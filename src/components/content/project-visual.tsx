import Image from "next/image";
import { toAssetUrl } from "@/lib/api/public";
import { ProjectMark } from "@/components/content/project-mark";

export function ProjectVisual({
  slug,
  name,
  img,
  className,
}: {
  slug: string;
  name: string;
  img?: string;
  className?: string;
}) {
  if (img) {
    return (
      <div className={`relative overflow-hidden ${className ?? ""}`}>
        <Image src={toAssetUrl(img)} alt={name} fill sizes="(min-width: 960px) 33vw, 100vw" className="object-cover" />
      </div>
    );
  }
  return <ProjectMark slug={slug} name={name} className={className} />;
}
