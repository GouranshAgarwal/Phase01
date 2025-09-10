import {Sequelize} from "sequelize";
import dotenv from "dotenv";
dotenv.config();



const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite'
});


export async function connectDb(){
    try {
        await sequelize.authenticate();
        console.log("Database connected");
    } catch (error) {
        console.log("Connection failed", error)
    }
}


export default sequelize