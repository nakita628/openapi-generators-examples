import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TelemetryDataSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const telemetryRouter = t.router({
  getTelemetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          anonymize: Schema.optionalKey(Schema.Boolean),
          details_level: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          per_collection: Schema.optionalKey(Schema.Boolean),
          timeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(60)),
          ),
        }),
      ),
    )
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
          result: Schema.optionalKey(TelemetryDataSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
