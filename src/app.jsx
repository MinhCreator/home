import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import { createSignal, onMount, Suspense } from "solid-js";

import { Toaster, toast } from "solid-sonner";
import { VERSION } from "./changelog";
import { settings } from "./settings/settings";
import "./app.css";

// Kept outside the settings storage on purpose: resetting settings should not
// make the update notice show up again.
const VERSION_KEY = "home-version";

export const [theme, setTheme] = createSignal(settings.get('theme').theme)

function UpdateNotifier() {
  onMount(() => {
    if (localStorage.getItem(VERSION_KEY) === VERSION) return;

    localStorage.setItem(VERSION_KEY, VERSION);

    // Wait for the Toaster to subscribe before emitting the notice.
    queueMicrotask(() => toast.info(`Homepage updated to v${VERSION}`, {
      description: "See what's new in Settings → About.",
      duration: 6000,
    }))
  })
}

export default function App() {
  return (
    <Router
      root={props => (
        <>
          <Suspense>
            {props.children}
            <Toaster theme={theme()} richColors />
            <UpdateNotifier />
          </Suspense>
        </>
      )}
    >
      <FileRoutes />
    </Router>
  );
}
