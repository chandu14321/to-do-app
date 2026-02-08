const mongoose = require("mongoose"); 




mongoose.connect("mongodb+srv://GurramSivaChandu:LOnlW3iYbfDocF70@testdb.vxuavqx.mongodb.net/todo-app")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("DB connection error:", err));


const taskSchema = new mongoose.Schema({
  title:  String,
  description: String,
  completed: Boolean
  
});

const Task = mongoose.model("todo-tasks", taskSchema);

module.exports = {Task};