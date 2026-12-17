// @vitest-environment jsdom
// Form tests. fetch is mocked, so no real email is ever sent.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AppShell } from "../App";
import { SITE } from "../config/site";

let sent: Record<string, unknown>[] = [];

beforeEach(() => {
  sent = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit) => {
      expect(url).toBe("https://api.web3forms.com/submit");
      sent.push(JSON.parse(String(init.body)));
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    }),
  );
});
afterEach(() => vi.unstubAllGlobals());

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppShell />
    </MemoryRouter>,
  );

async function fillCallbackForm(user: ReturnType<typeof userEvent.setup>, name: string, phone: string) {
  await user.type(screen.getByPlaceholderText("Full Name"), name);
  await user.type(screen.getByPlaceholderText("10-digit Mobile Number"), phone);
  await user.click(screen.getByRole("checkbox"));
  await user.click(screen.getByRole("button", { name: "Request a Callback" }));
}

describe("service page callback form", () => {
  it("sends the key, subject, name, mobile and service", async () => {
    const user = userEvent.setup();
    renderAt("/gst/gst-registration");
    await fillCallbackForm(user, "Asha Patel", "+91 98267 65899");

    await screen.findByText("Request received");
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({
      access_key: SITE.web3formsKey,
      subject: "Callback request – GST Registration",
      name: "Asha Patel",
      phone: "9826765899",
      service: "GST Registration",
      botcheck: false,
    });
    expect(sent[0].page_url).toBeTruthy();
  });

  it("does not send an invalid mobile number", async () => {
    const user = userEvent.setup();
    renderAt("/gst/gst-registration");
    await fillCallbackForm(user, "Asha Patel", "12345");

    expect(await screen.findByText("Enter a valid 10-digit Indian mobile number.")).toBeTruthy();
    expect(sent).toHaveLength(0);
  });

  it("shows a fresh form after moving to another service", async () => {
    const user = userEvent.setup();
    renderAt("/gst/gst-registration");
    await fillCallbackForm(user, "Asha Patel", "9826765899");
    await screen.findByText("Request received");

    // Footer link to a different service page
    await user.click(screen.getByRole("link", { name: "Private Limited Company" }));

    await screen.findByRole("heading", { level: 1, name: /Private Limited/i });
    expect(screen.queryByText("Request received")).toBeNull();
    const nameInput = screen.getByPlaceholderText("Full Name") as HTMLInputElement;
    expect(nameInput.value).toBe("");

    // And the new form sends the new service name
    await fillCallbackForm(user, "Ravi Kumar", "9876543210");
    await screen.findByText("Request received");
    expect(sent).toHaveLength(2);
    expect(sent[1]).toMatchObject({ service: "Private Limited Company", name: "Ravi Kumar", phone: "9876543210" });
  });
});

describe("/start-business enquiry", () => {
  it("sends the key, subject, name, mobile, service and city", async () => {
    const user = userEvent.setup();
    renderAt("/start-business");

    // The navbar also has a "Startup" button, so look inside the form only
    const form = within(document.querySelector("main form") as HTMLElement);
    await user.click(form.getByRole("button", { name: "Startup" }));
    await user.selectOptions(screen.getByLabelText(/Which service/), "private-limited-company");
    await user.click(screen.getByRole("button", { name: /Next/ }));
    await user.type(screen.getByLabelText("City"), "Indore");
    await user.click(screen.getByRole("button", { name: /Next/ }));
    await user.type(screen.getByLabelText("Full name"), "Asha Patel");
    await user.type(screen.getByLabelText("Mobile number"), "9826765899");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: "Submit Enquiry" }));

    await screen.findByText(/Thank you, Asha/);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({
      access_key: SITE.web3formsKey,
      subject: "Start business enquiry – Private Limited Company",
      name: "Asha Patel",
      phone: "9826765899",
      need: "Private Limited Company",
      category: "Startup",
      city: "Indore",
    });
  });
});

describe("contact page form", () => {
  async function fillContact(user: ReturnType<typeof userEvent.setup>, phone: string) {
    await user.type(screen.getByPlaceholderText("First Name"), "Asha");
    await user.type(screen.getByPlaceholderText("Last Name"), "Patel");
    await user.type(screen.getByPlaceholderText("Email Address"), "asha@example.com");
    await user.type(screen.getByPlaceholderText("10-digit Mobile Number"), phone);
    await user.type(screen.getByPlaceholderText("Tell us about your requirement..."), "Need GST registration");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /Submit Request/ }));
  }

  it("sends through submitLead and stays on the site", async () => {
    const user = userEvent.setup();
    const { container } = renderAt("/contact");
    // No plain HTML post to Web3Forms (which would take the customer to their page)
    expect(container.querySelector('form[action*="web3forms"]')).toBeNull();
    expect(container.querySelector('input[name="access_key"]')).toBeNull();

    await fillContact(user, "98267 65899");

    await screen.findByText("Message received");
    expect(sent).toHaveLength(1);
    expect(sent[0]).toMatchObject({
      access_key: SITE.web3formsKey,
      subject: "Contact enquiry – Asha Patel",
      name: "Asha Patel",
      phone: "9826765899",
      email: "asha@example.com",
      message: "Need GST registration",
    });
  });

  it("does not send an invalid mobile number", async () => {
    const user = userEvent.setup();
    renderAt("/contact");
    await fillContact(user, "5555");
    expect(await screen.findByText("Enter a valid 10-digit Indian mobile number.")).toBeTruthy();
    expect(sent).toHaveLength(0);
  });

  it("shows an error message when sending fails", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 500 })));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const user = userEvent.setup();
    renderAt("/contact");
    await fillContact(user, "9826765899");
    await waitFor(() => expect(screen.getByRole("alert").textContent).toContain(SITE.phoneDisplay));
  });
});
