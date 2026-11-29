import { mockLanding, mockSettings } from "./mock";

export async function getLandingPage() {
  return mockLanding;
}

export async function getSettings() {
  return mockSettings;
}