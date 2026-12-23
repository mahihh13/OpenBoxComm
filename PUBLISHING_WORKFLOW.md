# OpenBox Blog Publishing Workflow

## Initial deployment

1. Integrate all five article files into the existing OpenBox site (`/blogs` and `/blogs/[slug]`).
2. Keep Article 1 published (`status: 'published'`).
3. Keep Articles 2–5 as drafts (`status: 'draft'`).
4. Verify the public blog index (`/blogs`) and Article 1.
5. Verify drafts are not publicly listed, indexed, or exposed (return 404, excluded from `sitemap.xml`, `generateStaticParams`, related posts, and search).
6. Deploy using the existing project workflow.

## Every two days

For each next article:

1. Open the article entry in `lib/community-data.ts` (and verify its body content exists in `lib/Blog.ts`).
2. Change `status` from `'draft'` to `'published'`.
3. Set `date` to the actual release date (`YYYY-MM-DD`).
4. Review `seoTitle`, `metaDescription`, `tags`, `coverImage`, and article body.
5. Run the project's normal checks (`pnpm exec tsc --noEmit` and `pnpm build`).
6. Deploy through the existing workflow.
7. Confirm the public article URL (`https://openboxcomm.in/blogs/<slug>`) works and is included in `/sitemap.xml`.
8. Copy the exact OpenBox URL.

## Hashnode cross-post

1. Open the OpenBox Hashnode publication.
2. Create a new post using the same title and complete article body.
3. Use the matching cover image and relevant tags.
4. Select Hashnode's republishing/original article option.
5. Enter the exact OpenBox article URL as the original source/canonical URL.
6. Publish on Hashnode.
7. Check that the Hashnode post points to the OpenBox original as its canonical source.

## Do not

- Publish all five articles on the first deployment.
- Add future dates as a substitute for a real scheduler.
- Publish a Hashnode copy before the OpenBox original is live.
- Invent dates, author biographies, image URLs, or article statistics.
- Put API keys or tokens in source code.
