import Link from "next/link";
import Heading from "@/components/Heading"
import { orbitron } from "@/app/font"
import { getReviews } from "../../libs/reviews";

export default async function ReviewsPage() {
  const reviews = await getReviews ();
  return (
    <>
      <Heading>Reviews</Heading>
      <ul className="flex flex-col gap-3 ">
        <li className="bg-white  rounded shadow w-80 hover:shadow-xl">
          <Link href="/reviews/hollow-knight">
            <img src="/images/hollow-knight.jpg" alt="fffff"
              width={320} height={180}
              className="rounded-t"
            />
            <h2 className={`font-semibold py-1 text-center ${orbitron.className}`}>
              Hollow knight
            </h2>
          </Link>
        </li>
        <li className="bg-white  rounded shadow w-80 hover:shadow-xl">
          <Link href="/reviews/stardew-valley">
            <img src="/images/stardew-valley.jpg" alt="fffff"
              width={320} height={180}
              className="rounded-t"
            />
            <h2 className={`font-semibold py-1 text-center ${orbitron.className}`}>
              stardew Valley
            </h2>
          </Link>
        </li>
      </ul>

    </>
  );
}
