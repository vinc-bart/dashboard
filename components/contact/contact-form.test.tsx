// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { submitContact } from "@/lib/actions/contact";
import fr from "@/messages/fr.json";
import { ContactForm } from "./contact-form";

vi.mock("@/lib/actions/contact", () => ({
  submitContact: vi.fn(),
}));

vi.mock("@/i18n/navigation", () => ({
  Link: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: ReactNode;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const submitContactMock = vi.mocked(submitContact);

afterEach(() => {
  cleanup();
  submitContactMock.mockReset();
});

function renderForm() {
  return render(
    <NextIntlClientProvider locale="fr" messages={fr}>
      <ContactForm />
    </NextIntlClientProvider>,
  );
}

describe("ContactForm", () => {
  it("asks for a topic before calling the server", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.type(screen.getByLabelText("Nom"), "Ada Lovelace");
    await user.type(screen.getByLabelText("E-mail"), "ada@example.com");
    await user.type(screen.getByLabelText("Message"), "Bonjour");
    await user.click(screen.getByRole("button", { name: "Envoyer" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Choisissez un sujet.");
    expect(submitContactMock).not.toHaveBeenCalled();
  });
});
