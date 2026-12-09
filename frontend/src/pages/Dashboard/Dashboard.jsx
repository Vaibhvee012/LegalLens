
import {
  FileText,
  CheckCircle2,
  Clock3,
  AlertTriangle,
  Plus,
  ArrowUpRight,
  MoreHorizontal,
} from "lucide-react";

const stats = [
  {
    title: "Total Documents",
    value: "48",
    subtitle: "Across all workspaces",
    icon: FileText,
    color: "bg-[#FCE7DE]",
    iconColor: "text-[#D87956]",
  },
  {
    title: "Documents Analyzed",
    value: "36",
    subtitle: "AI analysis completed",
    icon: CheckCircle2,
    color: "bg-[#E4F0E8]",
    iconColor: "text-[#548568]",
  },
  {
    title: "Pending Reviews",
    value: "08",
    subtitle: "Awaiting your attention",
    icon: Clock3,
    color: "bg-[#FDF0D9]",
    iconColor: "text-[#C18A37]",
  },
  {
    title: "High Risk Findings",
    value: "04",
    subtitle: "Require closer review",
    icon: AlertTriangle,
    color: "bg-[#FBE5E2]",
    iconColor: "text-[#CB6659]",
  },
];

const documents = [
  {
    name: "Master Service Agreement",
    type: "Service Agreement",
    date: "Dec 08, 2026",
    status: "Analyzed",
    risk: "Medium",
  },
  {
    name: "Non-Disclosure Agreement",
    type: "NDA",
    date: "Dec 07, 2026",
    status: "Analyzed",
    risk: "Low",
  },
  {
    name: "Employment Contract",
    type: "Employment",
    date: "Dec 06, 2026",
    status: "Processing",
    risk: "Pending",
  },
  {
    name: "Vendor Partnership Agreement",
    type: "Partnership",
    date: "Dec 05, 2026",
    status: "Analyzed",
    risk: "High",
  },
];

function Dashboard() {
  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-1 text-xs text-gray-500">
            Workspace / Overview
          </p>

          <h1 className="font-serif text-3xl text-[#252525]">
            Good evening, Welcome back
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Here's what's happening with your legal documents.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-lg bg-[#F28B68] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#DF7957]">
          <Plus size={17} />
          Upload Document
        </button>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-[#EAEAEA] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  {stat.title}
                </p>

                <div className={`rounded-lg p-2 ${stat.color}`}>
                  <Icon size={19} className={stat.iconColor} />
                </div>
              </div>

              <h2 className="mt-4 text-3xl font-semibold text-[#292929]">
                {stat.value}
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                {stat.subtitle}
              </p>
            </div>
          );
        })}
      </section>

      {/* Main Dashboard Panels */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-5">

        {/* Recent Documents */}
        <div className="rounded-xl border border-[#EAEAEA] bg-white p-5 shadow-sm xl:col-span-3">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl text-[#292929]">
                Recent Documents
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Your recently uploaded legal documents
              </p>
            </div>

            <button className="text-sm font-medium text-[#D87956] hover:underline">
              View all
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left">
              <thead>
                <tr className="border-b border-gray-100 text-xs text-gray-400">
                  <th className="pb-3 font-medium">Document</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Risk</th>
                  <th className="pb-3"></th>
                </tr>
              </thead>

              <tbody>
                {documents.map((doc) => (
                  <tr
                    key={doc.name}
                    className="border-b border-gray-50 last:border-0"
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-[#FCE7DE] p-2">
                          <FileText size={17} className="text-[#D87956]" />
                        </div>

                        <div>
                          <p className="text-sm font-medium text-[#333333]">
                            {doc.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {doc.type}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 text-xs text-gray-500">
                      {doc.date}
                    </td>

                    <td className="py-4">
                      <span className={`rounded-full px-2.5 py-1 text-[11px] ${
                        doc.status === "Analyzed"
                          ? "bg-green-50 text-green-700"
                          : "bg-yellow-50 text-yellow-700"
                      }`}>
                        {doc.status}
                      </span>
                    </td>

                    <td className="py-4">
                      <span className={`text-xs font-medium ${
                        doc.risk === "High"
                          ? "text-red-600"
                          : doc.risk === "Medium"
                          ? "text-orange-600"
                          : doc.risk === "Low"
                          ? "text-green-600"
                          : "text-gray-400"
                      }`}>
                        {doc.risk}
                      </span>
                    </td>

                    <td className="py-4 text-gray-400">
                      <MoreHorizontal size={18} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Risk Overview */}
        <div className="rounded-xl border border-[#EAEAEA] bg-white p-5 shadow-sm xl:col-span-2">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl text-[#292929]">
                Risk Overview
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                Findings across analyzed documents
              </p>
            </div>

            <AlertTriangle size={19} className="text-[#D87956]" />
          </div>

          <div className="space-y-5">
            {[
              { name: "Critical", count: 2, width: "20%", color: "bg-red-500" },
              { name: "High", count: 4, width: "40%", color: "bg-orange-500" },
              { name: "Medium", count: 7, width: "70%", color: "bg-yellow-500" },
              { name: "Low", count: 5, width: "50%", color: "bg-green-600" },
            ].map((risk) => (
              <div key={risk.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">{risk.name}</span>
                  <span className="font-medium text-[#333333]">
                    {risk.count}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[#EEEEEE]">
                  <div
                    className={`h-full rounded-full ${risk.color}`}
                    style={{ width: risk.width }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-gray-100 pt-5">
            <p className="text-sm text-gray-500">
              Total risk findings
            </p>

            <div className="mt-1 flex items-end justify-between">
              <h3 className="text-3xl font-semibold text-[#292929]">
                18
              </h3>

              <button className="flex items-center gap-1 text-xs font-medium text-[#D87956]">
                View analysis <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Activity Panel */}
      <section className="rounded-xl border border-[#EAEAEA] bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl text-[#292929]">
              Recent Activity
            </h2>
            <p className="mt-1 text-xs text-gray-400">
              Latest activity in your workspace
            </p>
          </div>

          <button className="text-sm text-[#D87956] hover:underline">
            View activity
          </button>
        </div>

        <div className="space-y-4">
          {[
            {
              title: "Master Service Agreement uploaded",
              detail: "Document added to your workspace",
              time: "Today",
              icon: FileText,
            },
            {
              title: "AI document analysis completed",
              detail: "Risk and clause extraction finished",
              time: "Yesterday",
              icon: CheckCircle2,
            },
            {
              title: "New risk findings identified",
              detail: "4 findings require further review",
              time: "2 days ago",
              icon: AlertTriangle,
            },
          ].map((activity) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.title}
                className="flex items-center gap-4"
              >
                <div className="rounded-full bg-[#FCE7DE] p-2.5">
                  <Icon size={17} className="text-[#D87956]" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-[#333333]">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {activity.detail}
                  </p>
                </div>

                <span className="shrink-0 text-xs text-gray-400">
                  {activity.time}
                </span>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}

export default Dashboard;
