import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonStringOrStringArraySchema,
  InsightsCommonMetricTypeSchema,
  InsightsCommonTopQueriesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const insightsRouter = t.router({
  getInsightsTopQueries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: InsightsCommonMetricTypeSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsightsCommonTopQueriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
