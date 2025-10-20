import mongoose from "mongoose";

const ExpenseSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: false
        },
        amount: {
            type: Number,
            required: true
        },
        date: {
            type: Date,
            required: false,
            default: Date.now()
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Category',
            required: true
        }
        
    },
    {
        timestamps: true
    }
)

const Expense = mongoose.model("Expense", ExpenseSchema)

export default Expense;