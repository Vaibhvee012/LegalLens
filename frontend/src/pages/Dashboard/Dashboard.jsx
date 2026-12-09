
function Dashboard() {
  const stats = [
    { label: "Total Documents", value: "48", change: "+12 this month" },
    { label: "Documents Analyzed", value: "36", change: "75% completed" },
    { label: "Pending Reviews", value: "08", change: "Requires attention" },
    { label: "High Risk Findings", value: "04", change: "Needs review" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-gray-500">Workspace / Overview</p>
        <h1 className="mt-2 font-serif text-3xl text-[#202020]">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Welcome to your LegalLens document intelligence workspace.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[#E5E2DF] bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{stat.label}</p>
            <h2 className="mt-4 text-3xl font-semibold text-[#202020]">
              {stat.value}
            </h2>
            <p className="mt-2 text-xs text-[#E77F5B]">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="rounded-xl border border-[#E5E2DF] bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl">Recent Documents</h2>

          <div className="mt-5 space-y-4">
            {[
              "Master Service Agreement",
              "Non-Disclosure Agreement",
              "Employment Contract",
              "Vendor Partnership Agreement",
            ].map((document) => (
              <div
                key={document}
                className="flex items-center justify-between border-b border-gray-100 pb-3"
              >
                <span className="text-sm text-gray-700">{document}</span>
                <span className="rounded-full bg-orange-50 px-3 py-1 text-xs text-orange-700">
                  Review
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[#E5E2DF] bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl">Risk Overview</h2>

          <div className="mt-5 space-y-5">
            {[
              { label: "Critical", value: 2, color: "bg-red-500" },
              { label: "High", value: 4, color: "bg-orange-500" },
              { label: "Medium", value: 7, color: "bg-yellow-500" },
              { label: "Low", value: 5, color: "bg-green-500" },
            ].map((risk) => (
              <div key={risk.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">{risk.label}</span>
                  <span className="font-semibold">{risk.value}</span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full ${risk.color}`}
                    style={{ width: `${(risk.value / 18) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
