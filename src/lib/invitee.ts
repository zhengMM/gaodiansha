import type { RandomResult } from "@/types";

export function normalizeInvitee(name: string): string {
  return name.trim();
}

export function enhanceEatResult(
  result: RandomResult,
  inviteeRaw: string
): RandomResult {
  const invitee = normalizeInvitee(inviteeRaw);
  if (!invitee || result.category !== "eat") return result;

  return {
    ...result,
    invitee,
    roast: `${result.roast} 这顿请 ${invitee} 一起吃，单已 mentally 记在他名下了。`,
  };
}

export function formatInviteeShareLine(invitee: string): string {
  return `请客对象：${invitee}`;
}
