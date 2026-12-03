import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const listRouter = t.router({
  getListListId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          author: Schema.optionalKey(
            Schema.String.annotate({
              description: '`user_id` of the author',
              jsonSchemaExamples: ['1985b61817c3'],
            }),
          ),
          claps: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [48] }),
          ),
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Number of articles in the list',
              jsonSchemaExamples: [18],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-03-12 06:46:46'] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'Collections of all the articles and resources related to Medium API',
              ],
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] })),
          last_item_inserted_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-03-12 06:53:02'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Medium API'] })),
          responses_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
          ),
          thumbnail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Image URL',
              jsonSchemaExamples: [
                'https://miro.medium.com/0*8f634a2860234802375db89fbfcccb5cc717f3fd.jpeg',
              ],
            }),
          ),
          voters: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListListIdArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] })),
          list_articles: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['90a01549d8db'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListListIdResponses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['38f9e0f9bea6'] })),
          responses: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['f31a257b42e8'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
