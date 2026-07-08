import Image from "next/image";
import Link from "next/link";
import { institute } from "@/lib/site-data";

type BrandLogoProps = {
  variant?: "header" | "footer";
  linked?: boolean;
};

export function BrandLogo({ variant = "header", linked = true }: BrandLogoProps) {
  const isHeader = variant === "header";
  const size = isHeader ? 88 : 96;

  const content = (
    <div className="group flex flex-col items-center text-center">
      <div className="relative shrink-0 transition-transform duration-300 group-hover:scale-[1.03]">
        <Image
          src="/logo.png"
          alt={institute.name}
          width={size}
          height={size}
          priority={isHeader}
          unoptimized
          className="relative h-auto w-auto max-h-[88px] max-w-[88px] object-contain drop-shadow-md sm:max-h-[96px] sm:max-w-[96px]"
          style={isHeader ? { width: size, height: size } : { width: size, height: size }}
        />
      </div>
      {!isHeader && (
        <p className="font-display mt-2 text-sm font-bold tracking-[0.06em] text-dharma-heading">
          {institute.name}
        </p>
      )}
    </div>
  );

  if (linked) {
    return (
      <Link
        href="/"
        className="inline-flex rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-yoga-saffron"
        aria-label={`${institute.name} home`}
      >
        {content}
      </Link>
    );
  }

  return content;
}
