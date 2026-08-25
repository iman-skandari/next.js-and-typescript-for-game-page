import { getReview } from "../../../libs/reviews"; 
import Heading from "@/components/Heading";
// import { exo2 } from "@/app/font"

export default async function ReviewPage({params}) {

    const { slug } = await params;
    const review = await getReview(slug)
    return (
        <>
            <Heading>{review.title}</Heading>
            <p className="italic pb-2 ">{review.date}</p>
            <img src={review.image} alt=""
                width={640} height={360} className="mb-2 rounded"
            />
            <article dangerouslySetInnerHTML={{ __html: review.html1 }}
                className="max-w-prose prose prose-slate" />
        </>
    );
}
