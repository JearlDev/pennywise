import ProgressBar from "../components/ui/ProgressBar";

export default function Dashboard() {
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
        <div className="bg-secondary rounded-lg p-5 lg:h-96 flex-1">
          <h3 className="h4">Recent transactions</h3>
          <div className="divider border-b border-heading/10 pt-4"></div>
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
          <div className="rounded-full w-56 h-56 lg:h-80 lg:w-80 bg-amber-300"></div>
          <div>
            <div className="h4 pb-2">Category Breakdown</div>
            <ul className="font-primary text-lg">
              <li className="flex items-center gap-3 pt-2">
                <div className="bg-orange-400 rounded-full h-5 w-5"></div>
                Recurring Bills
              </li>
              <li className="flex items-center gap-3 pt-2">
                <div className="bg-pink-400 rounded-full h-5 w-5"></div>
                Transport
              </li>
              <li className="flex items-center gap-3 pt-2">
                <div className="bg-green-400 rounded-full h-5 w-5"></div>
                Groceries
              </li>
              <li className="flex items-center gap-3 pt-2">
                <div className="bg-blue-400 rounded-full h-5 w-5"></div>
                Entertainment
              </li>
              <li className="flex items-center gap-3 pt-2">
                <div className="bg-yellow-400 rounded-full h-5 w-5"></div>
                Other
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
