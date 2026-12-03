import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const reviewsRouter = t.router({
  getReviewsAnime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          preliminary: Schema.optionalKey(Schema.Boolean),
          spoilers: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewsManga: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          preliminary: Schema.optionalKey(Schema.Boolean),
          spoilers: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
