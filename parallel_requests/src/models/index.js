import User from "./user.js";
import Report from "./report.js";

User.hasMany(Report, {foreignKey: "user_id"});
Report.belongsTo(User, {foreignKey: "user_id"});

export {User, Report};
