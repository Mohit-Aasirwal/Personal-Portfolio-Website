import { experience, facts, me, numbers, side, work } from "@/content/site";

export const dynamic = "force-static";

// A plain-text summary of the page for AI assistants, built from the same content as the site
export function GET() {
  const lines = [
    `# ${me.name}`,
    "",
    `> ${me.summary}`,
    "",
    "## At a glance",
    ...facts.map((fact) => `- ${fact.label}: ${fact.text}`),
    `- Contact: ${me.email}`,
    "",
    "## Results",
    ...numbers.map((n) => `- ${n.value}: ${n.label}`),
    "",
    `## Work at ${work.where} (${work.when})`,
    work.summary,
    "",
    ...work.pieces.flatMap((piece) => [`### ${piece.title}`, piece.result, piece.body, ...piece.points.map((point) => `- ${point}`), ""]),
    "## Experience",
    ...experience.map((job) => `- ${job.when}: ${job.who}, ${job.what}`),
    "",
    "## Side project",
    `- ${side.name} (${side.year}): ${side.body} ${side.url}`,
    "",
    "## Links",
    `- Website: ${me.site}`,
    `- Resume: ${me.resume}`,
    `- GitHub: ${me.github}`,
    `- LinkedIn: ${me.linkedin}`,
    `- Email: ${me.email}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
