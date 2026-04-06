import SummaryCards from "./SummaryCards";
import Transactions from "./Transactions";
import Insights from "./Insights";
import Charts from "./Charts";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <SummaryCards />
      <Charts />
      <Transactions />
      <Insights />
    </div>
  );
};

export default Dashboard;