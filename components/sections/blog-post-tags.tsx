import { Badge } from "@/components/ui/badge";

export function BlogPostTags({ tags }: { tags: string[] }) {
  return (
    <div className="flex gap-1.5 flex-wrap">
      {tags?.map((tag) => (
        <Badge key={tag} variant="outline" className="px-2 py-0 text-[11px] font-medium text-gray-400">
          {tag}
        </Badge>
      ))}
    </div>
  );
}
