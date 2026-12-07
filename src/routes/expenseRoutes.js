const express = require("express");
const router = express.Router();

const {getAll,getExpense,createExpense,updateExpense,deleteExpense} = require("../controller/expenseController");

router.get("/",getAll);
router.get("/:id",getExpense);
router.post("/",createExpense);
router.put("/",updateExpense);
router.put("/:id",updateExpense);
router.delete("/",deleteExpense);
router.delete("/:id",deleteExpense);

module.exports=router;