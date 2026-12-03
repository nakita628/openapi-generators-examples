import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const topfeedsRouter = t.router({
  getTopfeedsTagMode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag: Schema.String.annotate({ jsonSchemaExamples: ['artificial-intelligence'] }),
          mode: Schema.String.annotate({ jsonSchemaExamples: ['new'] }),
          after: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [10] }),
          count: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [20] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topfeeds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['b2076afc4930'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
