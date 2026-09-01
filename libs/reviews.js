
import { readdir, readFile } from "node:fs/promises";
import matter from "gray-matter";
import path from "node:path";
import { marked } from "marked";


//todo  getFeaturedReview//
export async function getFeaturedReview() {
    const reviews = await getReviews()
    return reviews[0]
}


export async function getReview(slug) {
    const filePath = path.join(process.cwd(), `content/reviews/${slug}.md`);
    const text = await readFile(filePath, "utf8");

    const { content, data: { title, date, image } } = matter(text);
    const html1 = marked.parse(content);
    return { slug, html1, title, date, image }
}

export async function getReviews() {
    const slugs = await getSlugs()
    const reviews = [];
    for (const slug of slugs) {
        const review = await getReview(slug);
        reviews.push(review)
    }
    //todo sort reviews by most recent first//
    reviews.sort((a, b) => b.date.localeCompare(a.date))
    return reviews;
}
export async function getSlugs() {
    const reviewsDir = path.join(process.cwd(), "content/reviews");
    const files = await readdir(reviewsDir);
    return files.filter(file => file.endsWith(".md"))
        .map((file) =>
            file.slice(0, -'.md'.length));
}