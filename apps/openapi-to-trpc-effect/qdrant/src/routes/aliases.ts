import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CollectionsAliasesResponseSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  getAliases: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage: Schema.Union([UsageSchema, Schema.NullOr(Schema.Unknown)]).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          time: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({
              description: 'Time spent to process this request',
              jsonSchemaExamples: [0.002],
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          result: Schema.optionalKey(CollectionsAliasesResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
