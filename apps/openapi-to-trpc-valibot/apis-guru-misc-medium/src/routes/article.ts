import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const articleRouter = t.router({
  getArticleArticleId: t.procedure
    .input(v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['f06086080568'] })) }))
    .output(
      v.partial(
        v.object({
          author: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })),
          claps: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [53] }),
          ),
          id: v.pipe(v.string(), v.metadata({ examples: ['f06086080568'] })),
          image_url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png'] }),
          ),
          is_locked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          is_series: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          lang: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
          last_modified_at: v.pipe(v.string(), v.metadata({ examples: ['2021-05-28 04:22:48'] })),
          publication_id: v.pipe(v.string(), v.metadata({ examples: ['e7040e67514c'] })),
          published_at: v.pipe(v.string(), v.metadata({ examples: ['2020-08-25 11:08:18'] })),
          reading_time: v.pipe(v.number(), v.metadata({ examples: [3.5720125786164] })),
          responses_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [10] }),
          ),
          subtitle: v.pipe(
            v.string(),
            v.metadata({ examples: ['Re-energize your relationship in the midst of a crisis'] }),
          ),
          tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['relationships'] }))),
          title: v.pipe(
            v.string(),
            v.metadata({ examples: ['4 Tips to Strengthen Your Bonds — Now'] }),
          ),
          topics: v.array(v.pipe(v.string(), v.metadata({ examples: ['mental-health'] }))),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
              ],
            }),
          ),
          voters: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [3] }),
          ),
          word_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [845] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdContent: t.procedure
    .input(v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] })) }))
    .output(
      v.partial(
        v.object({
          content: v.pipe(
            v.string(),
            v.metadata({ examples: ['Article title\nArticle Subtitle\nArticle Content ....\n'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdFans: t.procedure
    .input(v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }))
    .output(
      v.partial(
        v.object({
          article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
          count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [145] }),
          ),
          voters: v.array(v.pipe(v.string(), v.metadata({ examples: ['fa40650a485'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdMarkdown: t.procedure
    .input(v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }))
    .output(
      v.partial(
        v.object({
          markdown: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '# Article title\n## Article Subtitle\nArticle **Content** with lot of _markups_ ....\n![Images Alt](Image URL)\n',
              ],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdRelated: t.procedure
    .input(v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
          related_articles: v.array(v.pipe(v.string(), v.metadata({ examples: ['f393206c6626'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdResponses: t.procedure
    .input(v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })),
          responses: v.array(v.pipe(v.string(), v.metadata({ examples: ['a9bbc22aa1e6'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
