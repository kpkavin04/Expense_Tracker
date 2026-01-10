export interface Transaction {
  _id: string;
  userId: string;
  description: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string;
}
