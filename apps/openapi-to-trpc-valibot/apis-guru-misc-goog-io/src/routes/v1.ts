import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SerpDataSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CrawlQuery: t.procedure
    .input(v.object({ query: v.string() }))
    .output(
      v.partial(v.object({ answer: v.string(), results: v.array(v.string()), total: v.string() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesQuery: t.procedure
    .input(v.object({ query: v.string() }))
    .output(
      v.partial(
        v.object({
          answers: v.array(v.string()),
          image_results: v.array(
            v.partial(
              v.object({
                image: v.partial(v.object({ alt: v.string(), src: v.string() })),
                link: v.partial(
                  v.object({ domain: v.string(), href: v.string(), title: v.string() }),
                ),
              }),
            ),
          ),
          results: v.array(v.object({})),
          total: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NewsQuery: t.procedure
    .input(v.object({ query: v.string() }))
    .output(
      v.partial(
        v.object({
          entries: v.array(
            v.partial(
              v.object({
                guidislink: v.string(),
                id: v.string(),
                link: v.string(),
                links: v.string(),
                published: v.string(),
                published_parsed: v.string(),
                source: v.string(),
                sub_articles: v.string(),
                summary: v.string(),
                summary_detail: v.string(),
                title: v.string(),
                title_detail: v.string(),
              }),
            ),
          ),
          feed: v.partial(
            v.object({
              generator: v.string(),
              generator_detail: v.string(),
              language: v.string(),
              link: v.string(),
              links: v.string(),
              publisher: v.string(),
              publisher_detail: v.string(),
              rights: v.string(),
              rights_detail: v.string(),
              subtitle: v.string(),
              subtitle_detail: v.string(),
              title: v.string(),
              updated: v.string(),
              updated_parsed: v.string(),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SearchQuery: t.procedure
    .input(v.object({ query: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            answer: v.string(),
            results: v.array(
              v.partial(v.object({ description: v.string(), link: v.string(), title: v.string() })),
            ),
            total: v.string(),
          }),
        ),
        v.description('results'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Serp: t.procedure
    .input(SerpDataSchema)
    .output(
      v.partial(
        v.object({
          position: v.pipe(v.number(), v.integer()),
          query: v.string(),
          searched_results: v.pipe(v.number(), v.integer()),
          website: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
