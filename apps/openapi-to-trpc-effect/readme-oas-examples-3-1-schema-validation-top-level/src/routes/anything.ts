import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'id-exclusive-required': Schema.Number.check(
            Schema.isGreaterThan(10),
            Schema.isLessThan(20),
            Schema.isMultipleOf(2),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(12)))
            .annotate({ jsonSchemaExamples: [14] }),
          'id-exclusive-required-schema-v4': Schema.Number.check(
            Schema.isGreaterThan(10),
            Schema.isLessThan(20),
            Schema.isMultipleOf(2),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(12)))
            .annotate({ jsonSchemaExamples: [14] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
