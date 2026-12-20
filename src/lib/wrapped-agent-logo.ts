import agentLogos from "./wrapped-agent-logos.json";

const logos: Record<string, string> = agentLogos;
export function agentLogo(name: string) {
  return logos[name.toLowerCase().replace(/[^a-z0-9]/g, "")];
}
