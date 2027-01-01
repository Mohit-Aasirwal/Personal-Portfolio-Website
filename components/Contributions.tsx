type Day = { date: string; level: number; label: string };

// GitHub serves the profile calendar as public HTML, so no token is needed.
async function load(user: string): Promise<{ days: Day[]; total: string } | null> {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, {
      headers: { "User-Agent": "Mozilla/5.0 (portfolio contribution graph)" },
      next: { revalidate: 21600 },
    });
    if (!res.ok) return null;
    const html = await res.text();

    const tips = new Map<string, string>();
    for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)</g)) tips.set(m[1], m[2].trim().replace(/\.$/, ""));

    const days: Day[] = [];
    for (const [td] of html.matchAll(/<td[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
      const date = td.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
      const level = td.match(/data-level="(\d)"/)?.[1];
      const id = td.match(/\bid="([^"]+)"/)?.[1];
      if (date && level) days.push({ date, level: Number(level), label: (id && tips.get(id)) || date });
    }
    const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1];
    if (days.length < 300 || !total) return null;

    days.sort((a, b) => a.date.localeCompare(b.date));
    return { days, total };
  } catch {
    return null;
  }
}

export async function Contributions({ user, url }: { user: string; url: string }) {
  const data = await load(user);
  if (!data) return null;

  return (
    <section id="code" className="row">
      <div className="side">
        <h2>Code</h2>
        <p className="mono">Daily activity</p>
      </div>
      <div>
        <h3>{data.total} contributions on GitHub in the last year</h3>
        <div className="cal" role="img" aria-label={`${data.total} contributions on GitHub in the last year`}>
          {data.days.map((day) => (
            <i key={day.date} data-l={day.level} title={day.label} />
          ))}
        </div>
        <p className="cal-foot mono">
          <a href={url}>github.com/{user}</a>
          <span className="cal-key" aria-hidden="true">
            Less <i data-l="0" />
            <i data-l="1" />
            <i data-l="2" />
            <i data-l="3" />
            <i data-l="4" /> More
          </span>
        </p>
      </div>
    </section>
  );
}
