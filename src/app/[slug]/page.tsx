import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROFILES } from "@/data/profiles";
import { ProfileRich } from "@/components/profile/ProfileRich";
import { ProfileCard } from "@/components/profile/ProfileCard";

// Talent profile pages live at the site root on the live site (/siva-natakala/ etc.),
// so they do here too. Every profile is prerendered; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PROFILES).map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = PROFILES[slug];
  return p ? { title: `${p.pageTitle} – sharmasthfilms.in` } : {};
}

export default async function ProfilePage(props: PageProps<"/[slug]">) {
  const { slug } = await props.params;
  const p = PROFILES[slug];
  if (!p) notFound();

  if (p.layout === "rich") return <ProfileRich p={p} />;
  if (p.layout === "card") return <ProfileCard p={p} />;

  // The live page for this talent has no content yet: just the WordPress page title.
  return (
    <div className="pf-empty">
      <h1 className="talent-page-title">{p.name}</h1>
    </div>
  );
}
