// Paste your Firebase details here (see the setup guide).
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
};
export const configured = !firebaseConfig.apiKey.startsWith("PASTE");
