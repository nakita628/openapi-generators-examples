import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const articleRouter = t.router({
  getArticleArticleId: t.procedure
    .input(z.object({ article_id: z.string().meta({ examples: ['f06086080568'] }) }))
    .output(
      z.object({
        author: z
          .string()
          .meta({ examples: ['1985b61817c3'] })
          .exactOptional(),
        claps: z
          .int32()
          .meta({ examples: [53] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['f06086080568'] })
          .exactOptional(),
        image_url: z
          .string()
          .meta({ examples: ['https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png'] })
          .exactOptional(),
        is_locked: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        is_series: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        lang: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        last_modified_at: z
          .string()
          .meta({ examples: ['2021-05-28 04:22:48'] })
          .exactOptional(),
        publication_id: z
          .string()
          .meta({ examples: ['e7040e67514c'] })
          .exactOptional(),
        published_at: z
          .string()
          .meta({ examples: ['2020-08-25 11:08:18'] })
          .exactOptional(),
        reading_time: z
          .number()
          .meta({ examples: [3.5720125786164] })
          .exactOptional(),
        responses_count: z
          .int32()
          .meta({ examples: [10] })
          .exactOptional(),
        subtitle: z
          .string()
          .meta({ examples: ['Re-energize your relationship in the midst of a crisis'] })
          .exactOptional(),
        tags: z.array(z.string().meta({ examples: ['relationships'] })).exactOptional(),
        title: z
          .string()
          .meta({ examples: ['4 Tips to Strengthen Your Bonds — Now'] })
          .exactOptional(),
        topics: z.array(z.string().meta({ examples: ['mental-health'] })).exactOptional(),
        url: z
          .string()
          .meta({
            examples: [
              'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
            ],
          })
          .exactOptional(),
        voters: z
          .int32()
          .meta({ examples: [3] })
          .exactOptional(),
        word_count: z
          .int32()
          .meta({ examples: [845] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdContent: t.procedure
    .input(z.object({ article_id: z.string().meta({ examples: ['562c5821b5f0'] }) }))
    .output(
      z.object({
        content: z
          .string()
          .meta({ examples: ['Article title\nArticle Subtitle\nArticle Content ....\n'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdFans: t.procedure
    .input(z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) }))
    .output(
      z.object({
        article_id: z
          .string()
          .meta({ examples: ['67fa62fc1971'] })
          .exactOptional(),
        count: z
          .int32()
          .meta({ examples: [145] })
          .exactOptional(),
        voters: z.array(z.string().meta({ examples: ['fa40650a485'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdMarkdown: t.procedure
    .input(z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) }))
    .output(
      z.object({
        markdown: z
          .string()
          .meta({
            examples: [
              '# Article title\n## Article Subtitle\nArticle **Content** with lot of _markups_ ....\n![Images Alt](Image URL)\n',
            ],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdRelated: t.procedure
    .input(z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['67fa62fc1971'] })
          .exactOptional(),
        related_articles: z.array(z.string().meta({ examples: ['f393206c6626'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdResponses: t.procedure
    .input(z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['67fa62fc1971'] })
          .exactOptional(),
        responses: z.array(z.string().meta({ examples: ['a9bbc22aa1e6'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
