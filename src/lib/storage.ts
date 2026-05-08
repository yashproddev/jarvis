"use client";

// Lightweight client-side persistence — localStorage wrapper.
// (Skipping Prisma/SQLite for demo speed — same UX, less ceremony.)

import { VCProfile, DealRecord } from "./types";
import { ACCEL_PROFILE } from "./profile";

const PROFILE_KEY = "jarvis.profile";
const DEALS_KEY = "jarvis.deals";
const ONBOARDED_KEY = "jarvis.onboarded";

export function getProfile(): VCProfile {
  if (typeof window === "undefined") return ACCEL_PROFILE;
  const raw = window.localStorage.getItem(PROFILE_KEY);
  if (!raw) return ACCEL_PROFILE;
  try {
    return JSON.parse(raw) as VCProfile;
  } catch {
    return ACCEL_PROFILE;
  }
}

export function saveProfile(p: VCProfile) {
  window.localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
  window.localStorage.setItem(ONBOARDED_KEY, "true");
}

export function isOnboarded(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(ONBOARDED_KEY) === "true";
}

export function getDeals(): DealRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(DEALS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as DealRecord[];
  } catch {
    return [];
  }
}

export function saveDeal(d: DealRecord) {
  const existing = getDeals().filter((x) => x.id !== d.id);
  const updated = [d, ...existing];
  window.localStorage.setItem(DEALS_KEY, JSON.stringify(updated));
}
