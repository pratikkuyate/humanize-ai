import { socialProfiles } from "@/lib/social";

function Icon({ id }) {
  if (id === "x") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (id === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-4 h-4">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return null;
}

/**
 * Links to the official profiles in lib/social.js.
 * variant "icons": compact icon buttons (footer). variant "list": icon + name + handle (contact page).
 */
export default function SocialLinks({ variant = "icons", className = "" }) {
  if (variant === "list") {
    return (
      <ul className={`flex flex-col sm:flex-row gap-3 ${className}`}>
        {socialProfiles.map((p) => (
          <li key={p.id}>
            <a
              href={p.url}
              target="_blank"
              rel="me noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:border-violet-400 hover:text-violet-600 dark:hover:border-violet-500 dark:hover:text-violet-400 transition-colors"
            >
              <Icon id={p.id} />
              <span className="font-medium">{p.name}</span>
              <span className="text-slate-400 dark:text-slate-500">{p.handle}</span>
            </a>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {socialProfiles.map((p) => (
        <a
          key={p.id}
          href={p.url}
          target="_blank"
          rel="me noopener noreferrer"
          aria-label={`Simply Humanize on ${p.name}`}
          title={`Simply Humanize on ${p.name}`}
          className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-violet-600 hover:border-violet-400 dark:hover:text-violet-400 dark:hover:border-violet-500 transition-colors"
        >
          <Icon id={p.id} />
        </a>
      ))}
    </div>
  );
}
