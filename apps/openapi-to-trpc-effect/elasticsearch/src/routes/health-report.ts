import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GlobalHealthReportIndicatorHealthStatusSchema,
  GlobalHealthReportIndicatorsSchema,
  TypesDurationSchema,
} from '../components'

const t = initTRPC.create()

export const healthReportRouter = t.router({
  getHealthReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: Schema.optionalKey(TypesDurationSchema),
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_name: Schema.String,
          indicators: GlobalHealthReportIndicatorsSchema,
          status: Schema.optionalKey(GlobalHealthReportIndicatorHealthStatusSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthReportFeature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature: Schema.Union([Schema.String, Schema.Array(Schema.String)]),
          timeout: Schema.optionalKey(TypesDurationSchema),
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_name: Schema.String,
          indicators: GlobalHealthReportIndicatorsSchema,
          status: Schema.optionalKey(GlobalHealthReportIndicatorHealthStatusSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
