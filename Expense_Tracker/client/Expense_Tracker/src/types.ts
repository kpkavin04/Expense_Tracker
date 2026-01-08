export interface Transaction {
  _id: string;
  userId: string;
  title: string;
  amount: number;
  type: "income" | "expense";
  category?: string;
  date: string;
}
