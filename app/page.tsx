import Link from "next/link";
import Heading from "@/components/Heading"
import { getFeaturedReview } from "@/libs/reviews"
import { exo2, orbitron } from "./font";




export default async function HomePage() {
  /// To load The Featured review///
  const review = await getFeaturedReview();

  return (
    <>
      <Heading>Indie Gamer</Heading>
      <p className={`pb-3 ${exo2.className}`}>Only the best Games, reviewed for you.</p>
      <div className="bg-white  rounded shadow w-80 hover:shadow-xl sm:w-full">
        <Link href={`/reviews/${review.slug}`}
          className="flex flex-col sm:flex-row"
        >
          <img src={review.image} alt="fffff"
            width={320} height={180}
            className="rounded-t sm:rounded-l sm:rounded-r-none"
          />
          <h2 className={`font-semibold py-1 text-center sm:px-2 ${orbitron.className}`}>
            {review.title}
          </h2>
        </Link>
      </div>
    </>
  );
}
