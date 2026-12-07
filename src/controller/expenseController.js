const Expense = require("../models/expenseModel");

const getAll = async (req,res) => {
    try{
        const filter = {}
        if(req.query.name){
            filter.name=req.query.name;
        }
        const expense = await Expense.find(filter);
        res.send(expense);
    }catch(error){
        res.status(500).send(error.message);
    }
}

const getExpense = async (req,res) => {
    try{
         const expense = await Expense.findById(req.params.id);
         if(!expense) res.status(404).send("product not found");
       return res.send(expense);
    }catch(error){
        res.status(500).send(error.message);
    }
}

const createExpense = async (req,res) => {
    try{
         const expense = await Expense.create(req.body);
        res.status(201).send("product creates successfully");
        
    }catch(error){
        res.status(500).send(error.message);
    }
}

const updateExpense = async (req,res) => {
    try{
         const expense = await Expense.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        if(!expense){
        res.status(404).send("product not found");
        }
        res.send(expense);
    }catch(error){
        res.status(500).send(error.message);
    }
}

const deleteExpense = async (req,res) => {
    try{
         const expense = await Expense.findByIdAndDelete(req.params.id);
        if(!expense){
        res.status(404).send("product not found");
        }
        res.send("expense is sucessfully delete");
    }catch(error){
        res.status(500).send(error.message);
    }
}

module.exports ={getAll,getExpense,createExpense,deleteExpense,updateExpense};