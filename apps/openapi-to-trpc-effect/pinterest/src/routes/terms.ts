import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { RelatedTermsSchema, TermsSuggestedResponseSchema } from '../components'

const t = initTRPC.create()

export const termsRouter = t.router({
  getTermsRelated: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ terms: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(RelatedTermsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTermsSuggested: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          term: Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(4))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TermsSuggestedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
