"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/ui/status-badge";
import { DataTable } from "@/components/ui/data-table";
import type { DataColumn } from "@/components/ui/data-table";

type Runner = {
  id: string;
  name: string;
  mode: "Hosted" | "Local";
  version: string;
  heartbeat: string;
  health: "healthy" | "offline";
  lease: "idle" | "expired";
};

const runners: Runner[] = [
  {
    id: "hosted-eu-1",
    name: "hosted-eu-1",
    mode: "Hosted",
    version: "1.8.2",
    heartbeat: "12s ago",
    health: "healthy",
    lease: "idle",
  },
  {
    id: "local-payments",
    name: "local-payments",
    mode: "Local",
    version: "1.8.1",
    heartbeat: "4m ago",
    health: "offline",
    lease: "expired",
  },
];

export default function RunnersPage() {
  const [selectedRunner, setSelectedRunner] = useState<Runner | null>(null);

  const handleRowAction = (runner: Runner) => {
    setSelectedRunner(runner);
    // In a real application, this would open a detail modal or navigate to a detail view
    console.log("Runner selected:", runner);
  };

  const columns: DataColumn<Runner>[] = [
    {
      key: "name",
      label: "Runner",
      render: (runner) => (
        <span className="font-semibold">{runner.name}</span>
      ),
      sortable: true,
      sortFn: (a, b) => a.name.localeCompare(b.name),
    },
    {
      key: "mode",
      label: "Mode",
      render: (runner) => runner.mode,
      sortable: true,
      sortFn: (a, b) => a.mode.localeCompare(b.mode),
    },
    {
      key: "version",
      label: "Version",
      render: (runner) => runner.version,
      sortable: true,
      sortFn: (a, b) => a.version.localeCompare(b.version),
    },
    {
      key: "heartbeat",
      label: "Heartbeat",
      render: (runner) => <span className="text-muted">{runner.heartbeat}</span>,
    },
    {
      key: "health",
      label: "Health",
      render: (runner) => (
        <StatusBadge
          status={runner.health === "healthy" ? "success" : "danger"}
        >
          {runner.health}
        </StatusBadge>
      ),
      sortable: true,
      sortFn: (a, b) => a.health.localeCompare(b.health),
    },
    {
      key: "lease",
      label: "Lease",
      render: (runner) => runner.lease,
      sortable: true,
      sortFn: (a, b) => a.lease.localeCompare(b.lease),
    },
  ];

  return (
    <AppShell
      title="Runner inventory"
      description="Operate hosted and local execution capacity."
    >
      <div className="flex justify-end">
        <button
          className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent/90"
          aria-label="Register a new runner"
        >
          Register runner
        </button>
      </div>

      <div className="mt-4">
        <DataTable
          caption="Registered runners"
          columns={columns}
          rows={runners}
          onRowAction={handleRowAction}
        />
      </div>

      {selectedRunner && (
        <div className="mt-6 rounded-lg border border-line bg-canvas p-4">
          <h2 className="font-semibold">Selected Runner</h2>
          <p className="mt-2 text-sm text-muted">
            You selected <strong>{selectedRunner.name}</strong>. Additional
            actions would be available here (e.g., restart, view logs, edit
            configuration).
          </p>
        </div>
      )}
    </AppShell>
  );
}
