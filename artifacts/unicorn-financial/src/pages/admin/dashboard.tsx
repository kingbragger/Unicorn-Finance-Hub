import { useState } from "react";
import { useLocation } from "wouter";
import {
  useGetAdminMe,
  useGetDashboardStats,
  useListApplications,
  useUpdateApplicationStatus,
  useDeleteApplication,
  useGetApplicationsByStatus,
  useGetRecentActivity,
  useListContactMessages,
  useAdminLogout,
  getGetDashboardStatsQueryKey,
  getListApplicationsQueryKey,
  getGetRecentActivityQueryKey,
  getGetApplicationsByStatusQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth";
import {
  LogOut,
  Users,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  Trash2,
  RefreshCw,
  MessageSquare,
  TrendingUp,
  ChevronDown,
  Shield,
} from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const STATUS_COLORS: Record<string, string> = {
  pending: "#f59e0b",
  approved: "#22c55e",
  rejected: "#ef4444",
};

const STATUS_ICONS: Record<string, typeof Clock> = {
  pending: Clock,
  approved: CheckCircle,
  rejected: XCircle,
};

function StatusBadge({ status }: { status: string }) {
  const Icon = STATUS_ICONS[status] ?? Clock;
  const colors: Record<string, string> = {
    pending: "bg-amber-100 text-amber-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${colors[status] ?? "bg-gray-100 text-gray-600"}`}>
      <Icon className="w-3 h-3" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function AdminDashboard() {
  const [, navigate] = useLocation();
  const { setToken } = useAuth();
  const qc = useQueryClient();
  const [selectedApp, setSelectedApp] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"applications" | "messages">("applications");
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const { data: me } = useGetAdminMe();
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: appsList, isLoading: appsLoading } = useListApplications();
  const { data: statusCounts } = useGetApplicationsByStatus();
  const { data: recentActivity } = useGetRecentActivity();
  const { data: messages } = useListContactMessages();

  const { mutate: updateStatus } = useUpdateApplicationStatus({
    mutation: {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getGetDashboardStatsQueryKey() });
        qc.invalidateQueries({ queryKey: getListApplicationsQueryKey() });
        qc.invalidateQueries({ queryKey: getGetApplicationsByStatusQueryKey() });
        qc.invalidateQueries({ queryKey: getGetRecentActivityQueryKey() });
      },
    },
  });

  const { mutate: deleteApp } = useDeleteApplication({
    mutation: {
      onSuccess: () => {
        setDeleteConfirm(null);
        setSelectedApp(null);
        qc.invalidateQueries({ queryKey: getGetDashboardStatsQueryKey() });
        qc.invalidateQueries({ queryKey: getListApplicationsQueryKey() });
        qc.invalidateQueries({ queryKey: getGetApplicationsByStatusQueryKey() });
      },
    },
  });

  const { mutate: logout } = useAdminLogout({
    mutation: {
      onSuccess: () => {
        setToken(null);
        navigate("/admin/login");
      },
    },
  });

  const applications = appsList?.applications ?? [];
  const selectedApplication = applications.find((a) => a.id === selectedApp);

  const chartData = (statusCounts ?? []).map((s) => ({
    name: s.status.charAt(0).toUpperCase() + s.status.slice(1),
    value: s.count,
  }));

  const COLORS = ["#f59e0b", "#22c55e", "#ef4444"];

  return (
    <div className="min-h-screen pt-16 bg-[#f0f2f7]">
      {/* Top bar */}
      <div className="bg-[#0a1628] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#d4a843]/20 flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#d4a843]" />
            </div>
            <div>
              <div className="text-white text-sm font-semibold">Admin Dashboard</div>
              <div className="text-white/50 text-xs">{me?.email}</div>
            </div>
          </div>
          <button
            onClick={() => logout({})}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-sm transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: FileText, label: "Total Applications", value: stats?.totalApplications ?? 0, color: "text-blue-600", bg: "bg-blue-50" },
            { icon: Clock, label: "Pending Review", value: stats?.pendingApplications ?? 0, color: "text-amber-600", bg: "bg-amber-50" },
            { icon: CheckCircle, label: "Approved", value: stats?.approvedApplications ?? 0, color: "text-green-600", bg: "bg-green-50" },
            { icon: XCircle, label: "Rejected", value: stats?.rejectedApplications ?? 0, color: "text-red-600", bg: "bg-red-50" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-5 border border-[#0a1628]/5 shadow-sm">
              <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold text-[#0a1628]">
                {statsLoading ? <RefreshCw className="w-5 h-5 animate-spin text-[#0a1628]/30" /> : stat.value}
              </div>
              <div className="text-[#0a1628]/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-2 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 border border-[#0a1628]/5 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center mb-3">
              <DollarSign className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-[#0a1628]">
              R{(stats?.totalLoanAmount ?? 0).toLocaleString()}
            </div>
            <div className="text-[#0a1628]/60 text-sm">Total Loan Value</div>
          </div>
          <div className="bg-white rounded-xl p-5 border border-[#0a1628]/5 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center mb-3">
              <MessageSquare className="w-5 h-5 text-teal-600" />
            </div>
            <div className="text-2xl font-bold text-[#0a1628]">{stats?.totalMessages ?? 0}</div>
            <div className="text-[#0a1628]/60 text-sm">Contact Messages</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Chart */}
          <div className="bg-white rounded-xl p-6 border border-[#0a1628]/5 shadow-sm">
            <h3 className="font-bold text-[#0a1628] mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#d4a843]" />
              Applications by Status
            </h3>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={chartData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                    {chartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-48 flex items-center justify-center text-[#0a1628]/40 text-sm">No data yet</div>
            )}
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-[#0a1628]/5 shadow-sm">
            <h3 className="font-bold text-[#0a1628] mb-4">Recent Activity</h3>
            {recentActivity && recentActivity.length > 0 ? (
              <div className="space-y-3">
                {recentActivity.map((item) => (
                  <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg bg-[#f8f9fc] border border-[#0a1628]/5">
                    <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                      item.status === "approved" ? "bg-green-500" : item.status === "rejected" ? "bg-red-500" : "bg-amber-500"
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#0a1628] font-medium truncate">{item.description}</p>
                      <p className="text-xs text-[#0a1628]/50">{new Date(item.timestamp).toLocaleString()}</p>
                    </div>
                    {item.status && <StatusBadge status={item.status} />}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-[#0a1628]/40 py-8 text-sm">No recent activity</div>
            )}
          </div>
        </div>

        {/* Main Table Area */}
        <div className="bg-white rounded-xl border border-[#0a1628]/5 shadow-sm overflow-hidden">
          <div className="flex border-b border-[#0a1628]/8">
            <button
              onClick={() => setActiveTab("applications")}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-semibold transition-colors ${
                activeTab === "applications" ? "text-[#d4a843] border-b-2 border-[#d4a843]" : "text-[#0a1628]/60 hover:text-[#0a1628]"
              }`}
            >
              <Users className="w-4 h-4" />
              Loan Applications ({appsList?.total ?? 0})
            </button>
            <button
              onClick={() => setActiveTab("messages")}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-semibold transition-colors ${
                activeTab === "messages" ? "text-[#d4a843] border-b-2 border-[#d4a843]" : "text-[#0a1628]/60 hover:text-[#0a1628]"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Contact Messages ({messages?.length ?? 0})
            </button>
          </div>

          {activeTab === "applications" && (
            <div className="overflow-x-auto">
              {appsLoading ? (
                <div className="flex items-center justify-center py-16">
                  <RefreshCw className="w-8 h-8 animate-spin text-[#0a1628]/30" />
                </div>
              ) : applications.length === 0 ? (
                <div className="text-center py-16 text-[#0a1628]/40">No applications yet</div>
              ) : (
                <table className="w-full">
                  <thead className="bg-[#f8f9fc] border-b border-[#0a1628]/8">
                    <tr>
                      {["Applicant", "Email", "Loan Amount", "Purpose", "Status", "Date", "Actions"].map((h) => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-[#0a1628]/60 uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0a1628]/5">
                    {applications.map((app) => (
                      <tr
                        key={app.id}
                        onClick={() => setSelectedApp(app.id === selectedApp ? null : app.id)}
                        className="hover:bg-[#f8f9fc] cursor-pointer transition-colors"
                      >
                        <td className="px-4 py-3">
                          <div className="font-medium text-[#0a1628] text-sm">{app.fullName}</div>
                          <div className="text-xs text-[#0a1628]/50">{app.phone}</div>
                        </td>
                        <td className="px-4 py-3 text-sm text-[#0a1628]/70">{app.email}</td>
                        <td className="px-4 py-3 text-sm font-semibold text-[#0a1628]">R{app.loanAmount.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-[#0a1628]/70 max-w-48 truncate">{app.loanPurpose}</td>
                        <td className="px-4 py-3"><StatusBadge status={app.status} /></td>
                        <td className="px-4 py-3 text-xs text-[#0a1628]/50">{new Date(app.createdAt).toLocaleDateString()}</td>
                        <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center gap-2">
                            <div className="relative">
                              <select
                                value={app.status}
                                onChange={(e) => updateStatus({ id: app.id, data: { status: e.target.value as "pending" | "approved" | "rejected" } })}
                                className="appearance-none pl-2 pr-6 py-1 text-xs border border-[#0a1628]/20 rounded-md bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#d4a843]"
                              >
                                <option value="pending">Pending</option>
                                <option value="approved">Approved</option>
                                <option value="rejected">Rejected</option>
                              </select>
                              <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-[#0a1628]/40 pointer-events-none" />
                            </div>
                            {deleteConfirm === app.id ? (
                              <div className="flex gap-1">
                                <button
                                  onClick={() => deleteApp({ id: app.id })}
                                  className="text-xs px-2 py-1 bg-red-600 text-white rounded"
                                >
                                  Confirm
                                </button>
                                <button
                                  onClick={() => setDeleteConfirm(null)}
                                  className="text-xs px-2 py-1 bg-gray-200 text-gray-700 rounded"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setDeleteConfirm(app.id)}
                                className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {activeTab === "messages" && (
            <div className="divide-y divide-[#0a1628]/5">
              {!messages || messages.length === 0 ? (
                <div className="text-center py-16 text-[#0a1628]/40">No contact messages yet</div>
              ) : (
                messages.map((msg) => (
                  <div key={msg.id} className="p-5 hover:bg-[#f8f9fc] transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-[#0a1628] text-sm">{msg.name}</div>
                        <div className="text-[#0a1628]/60 text-xs mb-2">{msg.email}</div>
                        <p className="text-[#0a1628]/70 text-sm leading-relaxed">{msg.message}</p>
                      </div>
                      <div className="text-xs text-[#0a1628]/50 whitespace-nowrap">{new Date(msg.createdAt).toLocaleDateString()}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Selected Application Detail Panel */}
        {selectedApplication && activeTab === "applications" && (
          <div className="mt-6 bg-white rounded-xl p-6 border border-[#0a1628]/5 shadow-sm">
            <h3 className="font-bold text-[#0a1628] text-lg mb-4">Application Details — {selectedApplication.fullName}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Full Name", value: selectedApplication.fullName },
                { label: "ID Number", value: selectedApplication.idNumber },
                { label: "Phone", value: selectedApplication.phone },
                { label: "Email", value: selectedApplication.email },
                { label: "Employment", value: selectedApplication.employmentStatus },
                { label: "Monthly Income", value: `R${selectedApplication.monthlyIncome.toLocaleString()}` },
                { label: "Loan Amount", value: `R${selectedApplication.loanAmount.toLocaleString()}` },
                { label: "Status", value: selectedApplication.status },
              ].map((item) => (
                <div key={item.label}>
                  <div className="text-xs text-[#0a1628]/50 uppercase tracking-wide mb-0.5">{item.label}</div>
                  <div className="text-sm font-medium text-[#0a1628]">{item.value}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[#0a1628]/8">
              <div className="text-xs text-[#0a1628]/50 uppercase tracking-wide mb-0.5">Loan Purpose</div>
              <p className="text-sm text-[#0a1628]/80">{selectedApplication.loanPurpose}</p>
            </div>
            {selectedApplication.notes && (
              <div className="mt-3">
                <div className="text-xs text-[#0a1628]/50 uppercase tracking-wide mb-0.5">Admin Notes</div>
                <p className="text-sm text-[#0a1628]/80">{selectedApplication.notes}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
