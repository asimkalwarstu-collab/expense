const mongoose = require("mongoose");

const expenseModel = new mongoose.Schema({
    title:{
          type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
      category:{
         type:String,
        required:true
    },
      type:{
         type:String,
         enum:["income","expense"],
        default:"expense"
    },
})
const Expense = mongoose.model("Expense",expenseModel);
module.exports = Expense;