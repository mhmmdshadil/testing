import { contact, profile, socials } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="wrap mt-24 md:mt-32">
      <div className="flex flex-col gap-4 border-t border-line py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p className="flex flex-col gap-1 sm:flex-row sm:gap-6">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location}</span>
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a className="transition-colors hover:text-accent" href={`mailto:${contact.email}`}>Email</a>
          </li>
          {socials.map((s) => (
            <li key={s.label}>
              <a className="transition-colors hover:text-accent" href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
