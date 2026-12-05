import type { TranslationMap } from "../lib/types.ts";
import { en } from "./en.ts";

// Native and notification details are optional; keep their copy out of startup.
const enLocalErrors = {
  runtimeErrors: {
    nativeCredential:
      "The app sent Gateway sign-in details OpenClaw couldn’t use. Reconnect in the app.",
    nativeAuthorization:
      "OpenClaw couldn’t use the app’s response to authorize this window. Reconnect in the app.",
    nativeGateway:
      "This window was opened for a different Gateway address. Select the Gateway in the app.",
    nativeUnavailable:
      "This window can’t get Gateway authorization from the app. Reopen it in the app.",
    nativeChallenge: "OpenClaw couldn’t use the Gateway’s request to verify this connection.",
    nativeTimeout:
      "The app didn’t authorize this window in time. If it keeps happening, reconnect in the app.",
    nativeClosed: "Native dashboard document closed",
  },
  notificationErrors: {
    gatewayChanged: "Gateway changed before the notification change could be saved.",
    manageDenied:
      "You need Gateway write access to manage browser notifications. Ask an admin for access.",
    readDenied: "Your Gateway access does not allow reading notification preferences.",
    vapidKey:
      "The Gateway didn’t send the key needed for browser notifications. Check the Gateway connection before trying again.",
    serviceWorkerTimeout: "Service worker not ready (timed out)",
    unavailable:
      "Push notifications aren’t available in this browser. Try opening the Control UI in a browser that supports them.",
    enableFirst: "Enable notifications before changing notification preferences.",
    vapidMismatch:
      "This browser’s notification subscription doesn’t match this Gateway. Use this Gateway’s own Control UI address, or ask whoever runs the mutually trusted Gateways to use matching notification keys.",
    permission: "Your browser didn’t grant notification permission ({permission}).",
  },
  nativeDeviceEditError: "Native settings returned an invalid edit result",
} satisfies TranslationMap;

export const registerLocalErrorsEnglish = Object.assign(
  () => {
    Object.assign(en.runtimeErrors, enLocalErrors.runtimeErrors);
    en.notificationErrors = enLocalErrors.notificationErrors;
    en.nativeDeviceEditError = enLocalErrors.nativeDeviceEditError;
  },
  { catalog: enLocalErrors },
);
