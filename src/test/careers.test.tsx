// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppShell } from "../App";

describe("careers page", () => {
  it("shows the no-openings message and hides unconfirmed jobs, salaries and perks", async () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/careers"]}>
        <AppShell />
      </MemoryRouter>,
    );
    const main = container.querySelector("main") as HTMLElement;
    await screen.findByText(/We have no open positions right now/);
    expect(main.textContent).toContain("Send your CV to info@efilingcart.com.");

    for (const hidden of ["Senior GST Expert", "Full Stack Developer", "Apply Now", "₹", "ESOP", "Bangalore", "Mumbai", "Asia"]) {
      expect(main.textContent, `"${hidden}" should be hidden`).not.toContain(hidden);
    }
    const cv = screen.getByRole("link", { name: /Send Your CV/ }) as HTMLAnchorElement;
    expect(cv.href).toMatch(/^mailto:info@efilingcart\.com/);
  });
});
