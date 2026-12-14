import { Icon, type IconName } from "./Icon";

const LABELS: Partial<Record<IconName, string>> = {
  instagram: "Instagram",
  facebook: "Facebook",
  "facebook-f": "Facebook",
  x: "X (Twitter)",
  twitter: "Twitter",
  youtube: "YouTube",
};

/** Social links have no URLs on the live site yet, so they point to "#". */
export function SocialIcons({ icons, className }: { icons: IconName[]; className: string }) {
  return (
    <div className={`social ${className}`}>
      {icons.map((name) => (
        <a key={name} href="#" aria-label={LABELS[name] ?? name}>
          <Icon name={name} />
        </a>
      ))}
    </div>
  );
}
