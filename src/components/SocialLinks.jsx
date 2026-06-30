const ICONS = {
  github: (
    <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.4 9.4 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.91 0 1.38-.01 2.49-.01 2.83 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
  ),
  linkedin: (
    <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3 9h4v12H3V9Zm6 0h3.83v1.64h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.14V21h-4v-5.46c0-1.3-.02-2.98-1.82-2.98-1.82 0-2.1 1.42-2.1 2.88V21H9V9Z" />
  ),
  twitter: (
    <path d="M18.9 2H22l-7.5 8.57L23 22h-6.9l-4.8-6.27L5.8 22H2.7l8-9.16L1.5 2h7.07l4.34 5.74L18.9 2Zm-1.2 18h1.9L7.4 4H5.4l12.3 16Z" />
  ),
  email: (
    <path d="M2 4h20v16H2V4Zm2 2v.4l8 5.1 8-5.1V6H4Zm16 2.9-7.45 4.75a1 1 0 0 1-1.1 0L4 8.9V18h16V8.9Z" />
  ),
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

export default function SocialLinks({ socials, className = "" }) {
  const links = [
    { name: "github", url: socials.github, label: "GitHub" },
    { name: "linkedin", url: socials.linkedin, label: "LinkedIn" },
    { name: "twitter", url: socials.twitter, label: "Twitter / X" },
    {
      name: "email",
      url: socials.email ? `mailto:${socials.email}` : "",
      label: "Email",
    },
  ].filter((item) => item.url);

  if (!links.length) return null;

  return (
    <ul className={`social-links ${className}`}>
      {links.map((item) => (
        <li key={item.name}>
          <a
            href={item.url}
            aria-label={item.label}
            target={item.name === "email" ? undefined : "_blank"}
            rel="noreferrer"
          >
            <Icon name={item.name} />
          </a>
        </li>
      ))}
    </ul>
  );
}
