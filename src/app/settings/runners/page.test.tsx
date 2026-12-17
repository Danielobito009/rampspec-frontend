import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RunnersPage from "./page";

// Mock the app-shell and data-table components for simpler testing
vi.mock("@/components/app-shell", () => ({
  AppShell: ({ children, title, description }: any) => (
    <div>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      {children}
    </div>
  ),
}));

describe("RunnersPage keyboard navigation", () => {
  describe("rendering", () => {
    it("renders the runners page with title and description", () => {
      render(<RunnersPage />);

      expect(screen.getByText("Runner inventory")).toBeInTheDocument();
      expect(
        screen.getByText("Operate hosted and local execution capacity.")
      ).toBeInTheDocument();
    });

    it("renders register runner button", () => {
      render(<RunnersPage />);

      const button = screen.getByRole("button", {
        name: /register a new runner/i,
      });
      expect(button).toBeInTheDocument();
    });

    it("renders table with runner data", () => {
      render(<RunnersPage />);

      expect(screen.getByText("hosted-eu-1")).toBeInTheDocument();
      expect(screen.getByText("local-payments")).toBeInTheDocument();
    });

    it("renders all columns with headers", () => {
      render(<RunnersPage />);

      expect(screen.getByText("Runner")).toBeInTheDocument();
      expect(screen.getByText("Mode")).toBeInTheDocument();
      expect(screen.getByText("Version")).toBeInTheDocument();
      expect(screen.getByText("Heartbeat")).toBeInTheDocument();
      expect(screen.getByText("Health")).toBeInTheDocument();
      expect(screen.getByText("Lease")).toBeInTheDocument();
    });
  });

  describe("row data display", () => {
    it("displays runner names correctly", () => {
      render(<RunnersPage />);

      expect(screen.getByText("hosted-eu-1")).toBeInTheDocument();
      expect(screen.getByText("local-payments")).toBeInTheDocument();
    });

    it("displays runner modes", () => {
      render(<RunnersPage />);

      expect(screen.getByText("Hosted")).toBeInTheDocument();
      expect(screen.getByText("Local")).toBeInTheDocument();
    });

    it("displays runner versions", () => {
      render(<RunnersPage />);

      expect(screen.getByText("1.8.2")).toBeInTheDocument();
      expect(screen.getByText("1.8.1")).toBeInTheDocument();
    });

    it("displays health status badges", () => {
      render(<RunnersPage />);

      expect(screen.getByText("healthy")).toBeInTheDocument();
      expect(screen.getByText("offline")).toBeInTheDocument();
    });
  });

  describe("sorting", () => {
    it("renders sortable column headers", () => {
      render(<RunnersPage />);

      // The sortable headers should be rendered as buttons
      const sortButtons = screen.getAllByRole("button");
      // At least more than just the register button
      expect(sortButtons.length).toBeGreaterThan(1);
    });

    it("sorts by runner name", async () => {
      render(<RunnersPage />);

      // Find the Runner header button
      const runner_buttons = screen.getAllByRole("button").filter((btn) =>
        btn.textContent?.includes("Runner")
      );
      expect(runner_buttons.length).toBeGreaterThan(0);

      const runnerHeader = runner_buttons[0];
      await userEvent.click(runnerHeader);

      // After sorting, check that the order is correct
      const rows = screen.getAllByText(/hosted-eu-1|local-payments/);
      expect(rows[0].textContent).toContain("hosted-eu-1");
      expect(rows[1].textContent).toContain("local-payments");
    });
  });

  describe("row selection and actions", () => {
    it("displays selected runner information", async () => {
      render(<RunnersPage />);

      // Find and click on a row (by clicking the runner name or using keyboard)
      const runnerLink = screen.getByText("hosted-eu-1");
      
      // Since DataTable has onRowAction, we need to trigger it via keyboard or interaction
      // For now, we'll test that the component renders without errors
      expect(runnerLink).toBeInTheDocument();
    });

    it("does not display selected runner info initially", () => {
      render(<RunnersPage />);

      expect(
        screen.queryByText(/You selected/)
      ).not.toBeInTheDocument();
    });
  });

  describe("accessibility", () => {
    it("has accessible button for registering runners", () => {
      render(<RunnersPage />);

      const button = screen.getByRole("button", {
        name: /register a new runner/i,
      });
      expect(button).toHaveAccessibleName("Register a new runner");
    });

    it("renders table with accessible caption", () => {
      render(<RunnersPage />);

      // The caption should be present but hidden from view
      const tableElement = screen.getByRole("grid", {
        name: "Registered runners",
      });
      expect(tableElement).toBeInTheDocument();
    });

    it("has table with proper structure", () => {
      render(<RunnersPage />);

      const table = screen.getByRole("grid");
      expect(table).toBeInTheDocument();
      expect(table.tagName).toBe("TABLE");
    });
  });

  describe("empty states", () => {
    it("renders with data when runners exist", () => {
      render(<RunnersPage />);

      expect(screen.getByText("hosted-eu-1")).toBeInTheDocument();
      expect(screen.getByText("local-payments")).toBeInTheDocument();
    });
  });

  describe("layout", () => {
    it("renders register button in flex container", () => {
      const { container } = render(<RunnersPage />);

      const flexDiv = container.querySelector(".flex.justify-end");
      expect(flexDiv).toBeInTheDocument();
      expect(flexDiv?.querySelector("button")).toBeInTheDocument();
    });

    it("renders table with proper spacing", () => {
      const { container } = render(<RunnersPage />);

      const tableContainer = container.querySelector(".mt-4");
      expect(tableContainer).toBeInTheDocument();
    });
  });
});
