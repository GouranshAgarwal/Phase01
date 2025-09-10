import express from "express";
import { connectDb } from "./config/db.js";
import { User, Report } from "./models/index.js";
import sequelize from "./config/db.js";

import workerpool from 'workerpool';


const app = express();
app.use(express.json());



app.listen(3000, () => {
  console.log(`🚀 Server running on http://localhost:${3000}`);
});



connectDb();

const pool = workerpool.pool();

const createReport = ()=>{ // only put data crunching type of tasks since each thread is isolated thus it doesn't have our instances like report and users
  
    let sum = 0;
    for (let i = 0; i < 5e10; i++) { // Load simulation
    sum += i;
    }

    return sum;

}

sequelize.sync({force: true})
.then(()=>{console.log("Database and tables are in sync")})
.catch((err)=>{
    console.log("Error sycing database and tables", err);
})


app.post("/users", async(req, res)=>{
    const user = await User.create({
        name: req.body.name
    });
    res.json(user);
})


// +++++++++++++++++++ This is the Brute Force approach, will cause server freeze (the problem I have to solve) +++++++++++++++++++++++++++++
/*
app.post("/reports", async (req, res) => {
  const report = await Report.create({
        status: "in_progress",
        result: null,
        user_id: req.body.user_id, 
    });

    res.json(report); // immediate response (can be a loading message too instead of this)

    let sum = 0;
    for (let i = 0; i < 5e10; i++) { // Load simulation
    sum += i;
    }

    report.status = "completed"; // update DB
    report.result = `Final processed result, sum=${sum}`;
    await report.save();

    console.log(`✅ Report ${report.id} completed for User ${report.user_id}`);

}); */

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

app.get("/status/:id", async (req, res) => {
  const report = await Report.findOne({
    where: { user_id: req.params.id }
    });

  if(!report){
    return res.status(404).json({error: "Report not found"});
  }
    res.json({status: report.status, result: report.result});
});

/*

Now the solution I can apply is to use a job queue and worker threads 
Worker threads and child processes are different, 
worker threads deal with CPU intensive js based tasks while child processes are external independent tasks, 
they can be used to execute any kind of tasks like scrips of other language, file conversion or other similar tasks.
It is best to use Worker Pool since it reuses existing threads instead of creating new ones, new ones are expensive.
it is more efficient than creating and terminating a worker for each task.
Queue prevents overload and keeps the server responsive.

*/

// Using worker Pool

app.post("/reports", async (req, res) => {

  const report = await Report.create({
        status: "in_progress",
        result: null,
        user_id: req.body.user_id, 
    });

    res.json(report); // immediate response (can be a loading message too instead of this)


    pool
    .exec(createReport, [], {maxWorkers: 2}) 
    .then(async(sum)=>{  // If I want to do the below tasks using worker too, that will be inefficient since each worker will initialize its own sequelize connection
      report.status = "completed"; // update DB
      report.result = `Final processed result, sum=${sum}`;
      await report.save();

      console.log(`✅ Report ${report.id} completed for User ${report.user_id}`);
    })
    .catch((err)=>{
      console.log("Error creating report", err);
    })
    
});


process.on("SIGINT", async()=>{
  console.log("shutting down...");
  await pool.terminate();
  process.exit(0);
});