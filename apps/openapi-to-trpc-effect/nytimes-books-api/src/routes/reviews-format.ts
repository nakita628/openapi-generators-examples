import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const reviewsFormatRouter = t.router({
  getReviewsFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['json', 'jsonp']),
          isbn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          title: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          'api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyright: Schema.optionalKey(Schema.String),
          num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                book_author: Schema.optionalKey(Schema.String),
                book_title: Schema.optionalKey(Schema.String),
                byline: Schema.optionalKey(Schema.String),
                isbn13: Schema.optionalKey(Schema.Array(Schema.String)),
                publication_dt: Schema.optionalKey(Schema.String),
                summary: Schema.optionalKey(Schema.String),
                url: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
