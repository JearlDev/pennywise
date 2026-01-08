import ProgressBar from "../components/ui/ProgressBar";
import PieChart from "../components/ui/PieChart";
import { NavLink } from "react-router-dom";

export default function Dashboard() {
  const categoryData = [
    { label: "Recurring Bills", value: 400, color: "#fb923c" },
    { label: "Transport", value: 450, color: "#f472b6" },
    { label: "Groceries", value: 350, color: "#4ade80" },
    { label: "Entertainment", value: 200, color: "#60a5fa" },
    { label: "Other", value: 150, color: "#facc15" },
  ];
  return (
    <div className="container pt-5 pb-10">
      <div className="content max-w-5xl">
        <h1 className="h2">Dashboard</h1>
      </div>
      <div className="divider border-b border-secondary pt-4"></div>
      <div className="content max-w-5xl">
        <h2 className="h3 pt-7">Monthly Breakdown </h2>
        <p>
          This is a breakdown of your monthly financials for your selected date
          range.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-4 pt-7">
        <div className="bg-green-400/60 rounded-lg p-5">
          <div>Net Income</div>
          <div className="h2 pt-4">$4,500</div>
        </div>
        <div className="bg-red-400/60 rounded-lg p-5">
          <div>Total Expenses</div>
          <div className="h2 pt-4">$2,500</div>
        </div>
        <div className="bg-blue-400/60 rounded-lg p-5">
          <div>Net Balance</div>
          <div className="h2 pt-4">$2,000</div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-4 pt-4">
        <div className="bg-secondary rounded-lg p-5 lg:h-96 w-full lg:w-1/2">
          <div className="flex justify-between items-center">
            <h3 className="h4">Recent transactions</h3>
            <NavLink to="/transactions" className="btn btn-secondary">
              View all
            </NavLink>
          </div>
          <div className="divider border-b border-heading/10 pt-4"></div>
          <div className="overflow-hidden w-full lg:h-72 pt-3">
            <div className="h-full w-full overflow-x-auto overflow-y-hidden">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="text-left border-b border-heading/10">
                    <th scope="col" className="pb-2 pr-4 font-semibold">
                      Date
                    </th>
                    <th scope="col" className="pb-2 pr-4 font-semibold">
                      Description
                    </th>
                    <th scope="col" className="pb-2 pr-4 font-semibold">
                      Category
                    </th>
                    <th scope="col" className="pb-2 text-right font-semibold">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-heading/5">
                    <td className="py-3 pr-4 whitespace-nowrap">Jan 7, 2026</td>
                    <td className="py-3 pr-4">Whole Foods Market</td>
                    <td className="py-3 pr-4">Groceries</td>
                    <td className="py-3 text-right text-red-400">-$87.50</td>
                  </tr>
                  <tr className="border-b border-heading/5">
                    <td className="py-3 pr-4 whitespace-nowrap">Jan 6, 2026</td>
                    <td className="py-3 pr-4">Netflix Subscription</td>
                    <td className="py-3 pr-4">Recurring Bills</td>
                    <td className="py-3 text-right text-red-400">-$15.99</td>
                  </tr>
                  <tr className="border-b border-heading/5">
                    <td className="py-3 pr-4 whitespace-nowrap">Jan 5, 2026</td>
                    <td className="py-3 pr-4">Salary Deposit</td>
                    <td className="py-3 pr-4">Income</td>
                    <td className="py-3 text-right text-green-400">
                      +$4,500.00
                    </td>
                  </tr>
                  <tr className="border-b border-heading/5">
                    <td className="py-3 pr-4 whitespace-nowrap">Jan 4, 2026</td>
                    <td className="py-3 pr-4">Gas Station</td>
                    <td className="py-3 pr-4">Transport</td>
                    <td className="py-3 text-right text-red-400">-$45.00</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 whitespace-nowrap">Jan 3, 2026</td>
                    <td className="py-3 pr-4">Movie Theater</td>
                    <td className="py-3 pr-4">Entertainment</td>
                    <td className="py-3 text-right text-red-400">-$32.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="lg:h-96 flex-1 bg-secondary rounded-lg p-5 pb-7">
          <h3 className="h4">Monthly Budgets</h3>
          <div className="divider border-b border-heading/10 pt-4"></div>
          <div className="lg:overflow-hidden lg:h-72 pt-4">
            <div className="h-full lg:overflow-auto flex flex-col gap-4 lg:pr-4">
              <div>
                <div className="pb-1 flex justify-between">
                  <div>Recurring Bills</div>
                  <div>$400 / $400</div>
                  <div className="text-amber-500 hidden md:block">At Limit</div>
                </div>
                <ProgressBar
                  value={100}
                  max={100}
                  indicatorColorClass="bg-amber-500"
                  rootColorClass="bg-amber-500/20"
                />
              </div>
              <div>
                <div className="pb-1 flex justify-between">
                  <div>Groceries</div>
                  <div>$350 / $400</div>
                  <div className="text-green-400 hidden md:block">
                    Under budget
                  </div>
                </div>
                <ProgressBar
                  value={78}
                  max={100}
                  indicatorColorClass="bg-green-500"
                  rootColorClass="bg-green-500/20"
                />
              </div>
              <div>
                <div className="pb-1 flex justify-between">
                  <div>Transport</div>
                  <div>$450 / $400</div>
                  <div className="text-red-400 hidden md:block">
                    Over budget
                  </div>
                </div>
                <ProgressBar
                  value={120}
                  max={100}
                  indicatorColorClass="bg-red-500"
                  rootColorClass="bg-red-500/20"
                />
              </div>
              <div>
                <div className="pb-1 flex justify-between">
                  <div>Transport</div>
                  <div>$450 / $400</div>
                  <div className="text-red-400 hidden md:block">
                    Over budget
                  </div>
                </div>
                <ProgressBar
                  value={100}
                  max={100}
                  indicatorColorClass="bg-red-500"
                  rootColorClass="bg-red-500/20"
                />
              </div>
              <div>
                <div className="pb-1 flex justify-between">
                  <div>Transport</div>
                  <div>$450 / $400</div>
                  <div className="text-red-400 hidden md:block">
                    Over budget
                  </div>
                </div>
                <ProgressBar
                  value={100}
                  max={100}
                  indicatorColorClass="bg-red-500"
                  rootColorClass="bg-red-500/20"
                />
              </div>
              <div>
                <div className="pb-1 flex justify-between">
                  <div>Transport</div>
                  <div>$450 / $400</div>
                  <div className="text-red-400 hidden md:block">
                    Over budget
                  </div>
                </div>
                <ProgressBar
                  value={100}
                  max={100}
                  indicatorColorClass="bg-red-500"
                  rootColorClass="bg-red-500/20"
                />
              </div>
              <div>
                <div className="pb-1 flex justify-between">
                  <div>Transport</div>
                  <div>$450 / $400</div>
                  <div className="text-red-400 hidden md:block">
                    Over budget
                  </div>
                </div>
                <ProgressBar
                  value={100}
                  max={100}
                  indicatorColorClass="bg-red-500"
                  rootColorClass="bg-red-500/20"
                />
              </div>
              <div>
                <div className="pb-1 flex justify-between">
                  <div>Transport</div>
                  <div>$450 / $400</div>
                  <div className="text-red-400 hidden md:block">
                    Over budget
                  </div>
                </div>
                <ProgressBar
                  value={100}
                  max={100}
                  indicatorColorClass="bg-red-500"
                  rootColorClass="bg-red-500/20"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-4 pt-4">
        <div className="bg-secondary rounded-lg p-5 flex flex-col md:flex-row gap-5 md:gap-10 lg:gap-20  items-center w-full">
          <PieChart data={categoryData} size={260} />
          <div>
            <div className="h4 pb-2">Category Breakdown</div>
            {categoryData.map((item, index) => (
              <li key={index} className="flex items-center gap-3 pt-2">
                <div
                  className="rounded-full h-5 w-5"
                  style={{ backgroundColor: item.color }}
                ></div>
                {item.label}
              </li>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
