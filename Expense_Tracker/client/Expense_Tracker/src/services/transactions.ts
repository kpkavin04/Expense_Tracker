import { Transaction } from "../types";

const API_URL = "http://localhost:5001/transactions";

export const transactionApi = {
  async getAll(token: string): Promise<Transaction[]> {
    const res = await fetch(API_URL, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to fetch transactions");
    }

    return res.json();
  },

  async update(
    token: string,
    id: string,
    updatedFields: Partial<Omit<Transaction, "_id" | "userId">>
  ): Promise<Transaction> {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updatedFields),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to update transaction");
    }

    return res.json();
  },

  async delete(token: string, id: string): Promise<{ message: string }> {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to delete transaction");
    }

    return res.json();
  },

  async create(
    token: string,
    transaction: Omit<Transaction, "_id" | "userId">
  ): Promise<Transaction> {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(transaction),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Failed to create transaction");
    }

    return res.json();
  },
};