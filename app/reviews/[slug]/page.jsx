import ShareLinkButton from "../../../components/ShareLinkButton";
import { getReview, getSlugs } from "../../../libs/reviews";
import Heading from "@/components/Heading";
// import { exo2 } from "@/app/font"


export async function generateStaticParams() {
    const slugs = await getSlugs()
    return slugs.map((slug) => ({ slug }))

}
export async function generateMetadata({ params }) {
    const { slug } = await params;
    const review = await getReview(slug)
    return {
        title: review.title
    }
}

export default async function ReviewPage({ params }) {
    const { slug } = await params;
    const review = await getReview(slug)
    return (
        <>
            <Heading>{review.title}</Heading>
            <div className="flex gap-3 items-baseline ">
                <p className="italic pb-2 ">{review.date}</p>
                <ShareLinkButton />
            </div>
            <img src={review.image} alt=""
                width={640} height={360} className="mb-2 rounded"
            />
            <article dangerouslySetInnerHTML={{ __html: review.html1 }}
                className="max-w-prose prose prose-slate" />
        </>
    );
}
