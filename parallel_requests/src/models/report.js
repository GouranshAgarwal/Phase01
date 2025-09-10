import sequelize from "../config/db.js";
import { Sequelize } from "sequelize";

const Report = sequelize.define("Report", {
    id:{
        type:Sequelize.INTEGER,
        autoIncrement:true,
        primaryKey:true,
        allowNull:false
    },
    status:{
        type: Sequelize.STRING,
        allowNull: false,
    },
    result:{
        type: Sequelize.STRING,
        allowNull: true
    }
});

export default Report;
