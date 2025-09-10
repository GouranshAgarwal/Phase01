import sequelize from "../config/db.js";
import { Sequelize } from "sequelize";
const User = sequelize.define("User", {
    id:{
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey:true,
        allowNull: false
    },
    name:{
        type: Sequelize.STRING,
        allowNull: false
    }
});

export default User;
