import { useState } from "react";
import { Plus, Trash2, TrendingDown } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const categories = [
  "Food & Dining", "Shopping", "Transportation", "Bills & Utilities",
  "Healthcare", "Entertainment", "Travel", "Education", "Other"
];

const categoryColors = [
  "#8B5CF6", "#F59E0B", "#EF4444", "#10B981", "#3B82F6",
  "#F97316", "#EC4899", "#8B5A2B", "#6B7280"
];

const BudgetTracker = () => {
  const [expenses, setExpenses] = useState([]);
  const [newExpense, setNewExpense] = useState({
    description: "",
    amount: "",
    category: "",
  });

  const addExpense = () => {
    if (newExpense.description && newExpense.amount && newExpense.category) {
      const expense = {
        id: Date.now().toString(),
        description: newExpense.description,
        amount: parseFloat(newExpense.amount),
        category: newExpense.category,
        date: new Date().toLocaleDateString(),
      };
      setExpenses([...expenses, expense]);
      setNewExpense({ description: "", amount: "", category: "" });
    }
  };

  const removeExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const chartData = categories.map((cat, i) => {
    const total = expenses
      .filter((exp) => exp.category === cat)
      .reduce((sum, exp) => sum + exp.amount, 0);
    return { name: cat, value: total, color: categoryColors[i] };
  }).filter(item => item.value > 0);

  return (
    <div className="bg-gradient-to-br from-purple-200 to-purple-300 border border-purple-600 rounded-xl shadow-xl p-8 w-full max-w-[80%] h-[700px] md:max-w-[900px] mx-auto col-span-2">
      <div className="flex items-center gap-2 text-xl font-semibold text-purple-700 mb-6">
        <TrendingDown className="h-5 w-5" /> Budget Tracker
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 bg-purple-300 rounded-lg mb-6">
        <div className="flex flex-col">
          <Label htmlFor="desc" className="mb-1">Description</Label>
          <Input
            id="desc"
            placeholder="Enter expense..."
            className="w-full"
            value={newExpense.description}
            onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
          />
        </div>
        <div className="flex flex-col">
          <Label htmlFor="amount" className="mb-1">Amount</Label>
          <Input
            id="amount"
            type="number"
            placeholder="0.00"
            className="w-full"
            value={newExpense.amount}
            onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
          />
        </div>
        <div className="flex flex-col">
          <Label className="mb-1">Category</Label>
          <Select
            value={newExpense.category}
            onValueChange={(val) => setNewExpense({ ...newExpense, category: val })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col justify-end">
          <Button
            onClick={addExpense}
            className="max-w-34 h-12 px-4 text-base font-semibold bg-purple-700 hover:bg-purple-800 text-white flex justify-center gap-2"
          >
            <h2 className="w-full">Add Expense</h2>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div>
          <h3 className="text-lg font-semibold mb-2">Expense Breakdown</h3>
          <div className="h-64">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartData} dataKey="value" cx="50%" cy="50%" innerRadius={40} outerRadius={80}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-{index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}`, "Amount"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center mt-16 text-gray-400">Add expenses to see your breakdown</div>
            )}
          </div>
          <div className="text-center mt-4 bg-purple-100 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Total Expenses</p>
            <p className="text-2xl font-bold text-purple-700">{totalExpenses.toFixed(2)}</p>
          </div>
        </div>

        
        <div>
          <h3 className="text-lg font-semibold mb-2">Recent Expenses</h3>
          <div className="max-h-80 overflow-y-auto space-y-2">
            {expenses.length > 0 ? (
              expenses.map((exp) => (
                <div
                  key={exp.id}
                  className="flex justify-between items-center p-3 bg-white border rounded-md shadow-sm"
                >
                  <div>
                    <p className="font-medium">{exp.description}</p>
                    <p className="text-sm text-gray-500">{exp.category} • {exp.date}</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <span className="font-semibold">{exp.amount.toFixed(2)}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeExpense(exp.id)}
                      className="text-red-500 hover:bg-red-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-400 mt-8">
                <p>No expenses added yet</p>
                <p className="text-sm">Start tracking your spending!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetTracker;
