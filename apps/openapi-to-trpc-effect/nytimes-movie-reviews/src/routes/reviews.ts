import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MovieSchema } from '../components'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  getReviewsSearchJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          'critics-pick': Schema.optionalKey(Schema.Literals(['Y', 'N'])),
          reviewer: Schema.optionalKey(Schema.String),
          'publication-date': Schema.optionalKey(Schema.String),
          'opening-date': Schema.optionalKey(Schema.String),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyright: Schema.optionalKey(Schema.String),
          num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          results: Schema.optionalKey(Schema.Array(MovieSchema)),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewsResourceTypeJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'resource-type': Schema.Literals(['all', 'picks']),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          order: Schema.Literals(['by-title', 'by-publication-date', 'by-opening-date']).pipe(
            Schema.withDecodingDefault(Effect.succeed('by-publication-date')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyright: Schema.optionalKey(Schema.String),
          num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          results: Schema.optionalKey(Schema.Array(MovieSchema)),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
