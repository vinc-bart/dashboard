// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it } from "vitest";
import fr from "@/messages/fr.json";
import { NotificationProvider, useNotify } from "./notifications";

afterEach(() => {
  cleanup();
});

function Probe() {
  const notify = useNotify();
  return (
    <div>
      <button type="button" onClick={() => notify({ tone: "status", message: "Profil enregistré." })}>
        status
      </button>
      <button
        type="button"
        onClick={() => notify({ tone: "danger", message: "Impossible de mettre à jour ce favori." })}
      >
        danger
      </button>
    </div>
  );
}

function renderStack() {
  return render(
    <NextIntlClientProvider locale="fr" messages={fr}>
      <NotificationProvider>
        <Probe />
      </NotificationProvider>
    </NextIntlClientProvider>,
  );
}

describe("NotificationProvider", () => {
  it("exposes a labelled notifications region", () => {
    renderStack();
    expect(screen.getByRole("region", { name: "Notifications" })).toBeInTheDocument();
  });

  it("shows a status toast in the polite notifications region", async () => {
    const user = userEvent.setup();
    renderStack();
    await user.click(screen.getByRole("button", { name: "status" }));
    const region = screen.getByRole("region", { name: "Notifications" });
    expect(region).toHaveAttribute("aria-live", "polite");
    expect(region).toHaveTextContent("Profil enregistré.");
  });

  it("shows a danger toast as role=alert", async () => {
    const user = userEvent.setup();
    renderStack();
    await user.click(screen.getByRole("button", { name: "danger" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Impossible de mettre à jour ce favori.",
    );
  });

  it("dismisses a toast when the close button is pressed", async () => {
    const user = userEvent.setup();
    renderStack();
    await user.click(screen.getByRole("button", { name: "status" }));
    expect(screen.getByText("Profil enregistré.")).toBeInTheDocument();
    await user.click(screen.getByLabelText("Fermer la notification"));
    expect(screen.queryByText("Profil enregistré.")).not.toBeInTheDocument();
  });
});
