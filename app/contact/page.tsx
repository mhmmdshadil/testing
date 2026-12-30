import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { contact, profile, socials } from "@/data/portfolio";

export const metadata: Metadata = { title: "Contact", description: contact.text };

const row = "-mx-4 flex flex-col gap-1 rounded-xl px-4 py-5 sm:flex-row sm:items-center sm:justify-between";

export default function ContactPage() {
  const links = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}`, external: false },
    ...socials.map((s) => ({ label: s.label, value: s.handle, href: s.url, external: true })),
  ];

  return (
    <div className="wrap grid gap-12 pt-16 md:grid-cols-12 md:pt-24">
      <header className="md:col-span-7">
        <h1 className="page-title rise">{contact.headline}</h1>
        <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-muted">{contact.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${contact.email}`} className="btn btn-primary">Send an email</a>
          <CopyEmail email={contact.email} />
        </div>
      </header>

      <ul className="self-end md:col-span-5 md:col-start-8">
        {links.map((link) => (
          <li key={link.label} className="border-t border-line">
            <a
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`${row} group transition-colors hover:bg-tile`}
            >
              <span className="font-medium">{link.label}</span>
              <span className="flex min-w-0 items-center gap-2 text-sm text-muted">
                <span className="truncate">{link.value}</span>
                <ArrowUpRight size={15} aria-hidden className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </span>
            </a>
          </li>
        ))}
        <li className="border-y border-line">
          <div className={row}>
            <span className="font-medium">Location</span>
            <span className="text-sm text-muted">{profile.location}</span>
          </div>
        </li>
      </ul>
    </div>
  );
}
