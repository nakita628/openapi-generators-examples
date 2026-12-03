import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const articleRouter = t.router({
  getArticleArticleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['f06086080568'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }),
          ),
          claps: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [53] }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['f06086080568'] })),
          image_url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://miro.medium.com/1*W0wM9xIeeIR3_Oo0E_thaA.png'],
            }),
          ),
          is_locked: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          is_series: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          lang: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
          last_modified_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-05-28 04:22:48'] }),
          ),
          publication_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['e7040e67514c'] }),
          ),
          published_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-08-25 11:08:18'] }),
          ),
          reading_time: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [3.5720125786164] }),
          ),
          responses_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [10] }),
          ),
          subtitle: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Re-energize your relationship in the midst of a crisis'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['relationships'] })),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['4 Tips to Strengthen Your Bonds — Now'],
            }),
          ),
          topics: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['mental-health'] })),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'https://medium.com/age-of-awareness/re-energizing-your-relationship-in-the-midst-of-a-crisis-f06086080568',
              ],
            }),
          ),
          voters: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [3] }),
          ),
          word_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [845] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['562c5821b5f0'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Article title\nArticle Subtitle\nArticle Content ....\n'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdFans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
          ),
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [145] }),
          ),
          voters: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['fa40650a485'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdMarkdown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          markdown: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] })),
          related_articles: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['f393206c6626'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getArticleArticleIdResponses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] })),
          responses: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['a9bbc22aa1e6'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
