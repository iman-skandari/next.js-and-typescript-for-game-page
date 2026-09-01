import Link from "next/link";
import Heading from "@/components/Heading"
import { orbitron } from "@/app/font"
import { getReviews } from "../../libs/reviews";

export const metadata={
  title:'Reviews',

}

export default async function ReviewsPage() {
  const reviews = await getReviews();
  return (
    <>
      <Heading>Reviews</Heading>
      <ul className="flex flex-row flex-wrap gap-3 ">
        {reviews.map((review) => (

          <li key={review.slug}
            className="bg-white  rounded shadow w-80 hover:shadow-xl">
            <Link href={`/reviews/${review.slug}`}>
              <img src={review.image} alt="fffff"
                width={320} height={180}
                className="rounded-t"
              />
              <h2 className={`font-semibold py-1 text-center ${orbitron.className}`}>
                {review.title}            </h2>
            </Link>
          </li>
        ))}

      </ul>

    </>
  );
}
