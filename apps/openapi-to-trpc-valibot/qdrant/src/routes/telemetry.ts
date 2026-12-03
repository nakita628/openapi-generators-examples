import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TelemetryDataSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const telemetryRouter = t.router({
  getTelemetry: t.procedure
    .input(
      v.object({
        anonymize: v.optional(v.boolean()),
        details_level: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        per_collection: v.optional(v.boolean()),
        timeout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 60),
      }),
    )
    .output(
      v.object({
        usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
        time: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Time spent to process this request'),
            v.metadata({ examples: [0.002] }),
          ),
        ),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
        result: v.optional(TelemetryDataSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
