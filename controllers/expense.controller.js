import Expense from "../models/expense.model.js";

const getExpenses = async (req, res) => {
    try {
        const expense = await Expense.find({}).populate('category');
        res.status(200).json(expense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getExpenseById = async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id).populate('category');
        res.status(200).json(expense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const createExpense = async (req, res) => {
    try {
        const expense = await Expense.create(req.body);
        res.status(201).json(expense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const updateExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const expense = await Expense.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json(expense);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;
        const expense = await Expense.findByIdAndDelete(id);

        if (!expense) {
            res.status(404).json({ message: "Expense not found" });
        }
        res.status(200).json( { message: "Expense deleted successfully" } );
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getExpensesByCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const expenses = await Expense.find({ category: id }).populate('category');
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export {
    getExpenses,
    getExpenseById,
    createExpense,
    updateExpense,
    deleteExpense,
    getExpensesByCategory
}