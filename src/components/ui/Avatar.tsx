import * as Avatar from "@radix-ui/react-avatar";

type AvatarProps = {
  imageUrl?: string;
  imageAlt?: string;
  fallback: string;
};

export default function AvatarComponent({
  imageUrl,
  imageAlt,
  fallback,
}: AvatarProps) {
  return (
    <Avatar.Root className="rounded-full w-12 h-12 bg-heading/90 flex items-center justify-center overflow-hidden">
      <Avatar.Image
        className="h-full w-full object-cover rounded-full"
        src={imageUrl}
        alt={imageAlt}
      />
      <Avatar.Fallback
        className="text-accent font-primary tracking-wide"
        delayMs={600}
      >
        {fallback}
      </Avatar.Fallback>
    </Avatar.Root>
  );
}
