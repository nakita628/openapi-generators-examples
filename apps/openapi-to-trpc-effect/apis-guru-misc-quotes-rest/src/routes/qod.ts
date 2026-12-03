import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { QuoteResponseSchema } from '../components'

const t = initTRPC.create()

export const qodRouter = t.router({
  getQod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQodCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQodLanguages: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
