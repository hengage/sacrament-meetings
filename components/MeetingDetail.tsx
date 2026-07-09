import type { SacramentMeeting } from "@/lib/types";

interface MeetingDetailProps {
  meeting: SacramentMeeting;
}

function formatHymn(hymn: SacramentMeeting["openingHymn"]) {
  return `#${hymn.number} - ${hymn.title}`;
}

export default function MeetingDetail({ meeting }: MeetingDetailProps) {
  const date = new Date(`${meeting.date}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const musicalNumbers = meeting.speakers.filter((item) => item.type === "musical-number");
  const speakers = meeting.speakers.filter((item) => item.type === "speaker");

  return (
    <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200 print:shadow-none print:ring-0">
      <header className="border-b border-stone-200 pb-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">
          Cedar Hills Ward
        </p>
        <h1 className="mt-3 text-3xl font-bold text-stone-950">Sacrament Meeting Program</h1>
        <p className="mt-2 text-stone-600">{date}</p>
      </header>

      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <Info label="Presiding" value={meeting.presiding} />
        <Info label="Conducting" value={meeting.conducting} />
        <Info label="Opening Hymn" value={formatHymn(meeting.openingHymn)} />
        <Info label="Opening Prayer" value={meeting.openingPrayer} />
        <Info label="Sacrament Hymn" value={formatHymn(meeting.sacramentHymn)} />
        <Info label="Closing Hymn" value={formatHymn(meeting.closingHymn)} />
        <Info label="Closing Prayer" value={meeting.closingPrayer} />
        <Info label="Stake Business" value={meeting.stakeBusiness ? "Yes" : "No"} />
      </dl>

      {meeting.announcements?.length ? (
        <AgendaSection title="Announcements" items={meeting.announcements} />
      ) : null}

      <AgendaSection
        title="Ward Business"
        items={meeting.wardBusiness.map((item) => item.description)}
        emptyText="No ward business listed."
      />

      <AgendaSection
        title="Speakers"
        items={speakers.map((speaker) => `${speaker.name}: ${speaker.topic}`)}
      />

      <AgendaSection
        title="Musical Numbers"
        items={musicalNumbers.map((number) => `${number.name}: ${number.topic}`)}
        emptyText="No musical number scheduled."
      />
    </article>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-stone-50 p-4">
      <dt className="text-sm font-semibold text-stone-900">{label}</dt>
      <dd className="mt-1 text-stone-700">{value}</dd>
    </div>
  );
}

function AgendaSection({
  title,
  items,
  emptyText = "None listed.",
}: {
  title: string;
  items: string[];
  emptyText?: string;
}) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold text-stone-950">{title}</h2>
      {items.length > 0 ? (
        <ul className="mt-3 space-y-2 text-stone-700">
          {items.map((item) => (
            <li key={item} className="rounded-xl border border-stone-200 px-4 py-3">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-stone-600">{emptyText}</p>
      )}
    </section>
  );
}


