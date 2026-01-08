import { useState, useEffect } from "react";
import { useAuth } from "../context/useAuth";
import { transactionApi } from "../services/transactions";
import { Transaction } from "../types";
import Sidebar from "../components/Sidebar";

const Transactions = () => {
  const { token } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [error, setError] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState<number | "">("");
  const [type, setType] = useState<"income" | "expense">("income");
  const [category, setCategory] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingDescription, setEditingDescription] = useState("");
  const [editingAmount, setEditingAmount] = useState<number | "">("");
  const [editingType, setEditingType] = useState<"income" | "expense">(
    "income"
  );
  const [editingCategory, setEditingCategory] = useState("");

  useEffect(() => {
    if (!token) return;

    const fetchTransactions = async () => {
      try {
        const data = await transactionApi.getAll(token);
        setTransactions(data);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to fetch");
      }
    };

    fetchTransactions();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    try {
      const newTransaction = await transactionApi.create(token, {
        description,
        amount: Number(amount),
        type,
        category,
        date: new Date().toISOString(),
      });

      setTransactions([newTransaction, ...transactions]);
      setDescription("");
      setAmount("");
      setType("income");
      setCategory("");
      setError("");
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Failed to create transaction"
      );
    }
  };

  const startEditing = (tx: Transaction) => {
    setEditingId(tx._id);
    setEditingDescription(tx.description);
    setEditingAmount(tx.amount);
    setEditingType(tx.type);
    setEditingCategory(tx.category);
  };

  const saveEdit = async (id: string) => {
    if (!token) return;
    try {
      const updated = await transactionApi.update(token, id, {
        description: editingDescription,
        amount: Number(editingAmount),
        type: editingType,
        category: editingCategory,
      });

      setTransactions(transactions.map((tx) => (tx._id === id ? updated : tx)));
      cancelEdit();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to update");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingDescription("");
    setEditingAmount("");
    setEditingType("income");
    setEditingCategory("");
  };

  const deleteTransaction = async (id: string) => {
    if (!token) return;
    try {
      await transactionApi.delete(token, id);
      setTransactions(transactions.filter((tx) => tx._id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  return (
    <div className="app-container">
      <button
        className="mobile-menu-toggle"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        <div className="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </button>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="main-content">
        <div className="transaction-form">
          <h2>Add Transaction</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit}>
            <input
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
            <input
              placeholder="Amount"
              type="number"
              value={amount}
              onChange={(e) =>
                setAmount(e.target.value ? Number(e.target.value) : "")
              }
              required
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value as "income" | "expense")}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <input
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <button type="submit">Add</button>
          </form>
        </div>

        <div className="table-container">
          <div className="table-header">
            <h2>Your Transactions</h2>
          </div>
          {transactions.length === 0 ? (
            <div className="empty-state">No transactions yet.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Amount</th>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx._id}>
                    <td>
                      {editingId === tx._id ? (
                        <input
                          value={editingDescription}
                          onChange={(e) =>
                            setEditingDescription(e.target.value)
                          }
                        />
                      ) : (
                        tx.description
                      )}
                    </td>
                    <td>
                      {editingId === tx._id ? (
                        <input
                          type="number"
                          value={editingAmount}
                          onChange={(e) =>
                            setEditingAmount(
                              e.target.value ? Number(e.target.value) : ""
                            )
                          }
                        />
                      ) : (
                        `${tx.amount.toFixed(2)}`
                      )}
                    </td>
                    <td>
                      {editingId === tx._id ? (
                        <select
                          value={editingType}
                          onChange={(e) =>
                            setEditingType(
                              e.target.value as "income" | "expense"
                            )
                          }
                        >
                          <option value="income">Income</option>
                          <option value="expense">Expense</option>
                        </select>
                      ) : (
                        <span className={`type-badge type-${tx.type}`}>
                          {tx.type}
                        </span>
                      )}
                    </td>
                    <td>
                      {editingId === tx._id ? (
                        <input
                          value={editingCategory}
                          onChange={(e) => setEditingCategory(e.target.value)}
                        />
                      ) : (
                        tx.category || "-"
                      )}
                    </td>
                    <td>{new Date(tx.date).toLocaleDateString()}</td>
                    <td>
                      {editingId === tx._id ? (
                        <>
                          <button onClick={() => saveEdit(tx._id)}>Save</button>
                          <button
                            className="btn-secondary"
                            onClick={cancelEdit}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="btn-secondary"
                            onClick={() => startEditing(tx)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn-danger"
                            onClick={() => deleteTransaction(tx._id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;