import Link from "next/link";
import Image from "next/image";

export default function Logo({
  href = "/",
}: {
  variant?: "dark" | "light";
  href?: string | null;
}) {
  const inner = (
    <Image
      src="/images/ashden-housing-navbar.png"
      alt="Ashden Housing"
      width={180}
      height={48}
      className="h-14 w-auto md:h-16 object-contain"
      priority
    />
  );

  if (!href) return inner;
  return (
    <Link href={href} className="inline-flex items-center">
      {inner}
    </Link>
  );
}
