import Link from "next/link";
import Heading from "@/components/Heading"

export default function ReviewPage() {
  return (
    <>
      <Heading>Reviews</Heading>
      <ul>
        <li>
          <Link href="/reviews/hollow-knight">
            Hollow knight
          </Link>
        </li>
        <li>
          <Link href="/reviews/stardew-valley">
            stardew Valley
          </Link>
        </li>
      </ul>
      <p>Here we list all the reviews.</p>
    </>
  );
}
