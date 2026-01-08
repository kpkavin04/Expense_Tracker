type Props = {
  category: string;
  amount: number;
};

const TransactionItem = ({ category, amount }: Props) => {
  return (
    <li>
      {category}: ${amount}
    </li>
  );
};

export default TransactionItem;
