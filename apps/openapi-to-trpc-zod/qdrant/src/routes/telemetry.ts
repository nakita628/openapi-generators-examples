import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TelemetryDataSchema, UsageSchema } from '../components'

const t = initTRPC.create()

export const telemetryRouter = t.router({
  getTelemetry: t.procedure
    .input(
      z.object({
        anonymize: z.boolean().exactOptional(),
        details_level: z.int().min(0).exactOptional(),
        per_collection: z.boolean().exactOptional(),
        timeout: z.int().min(1).default(60).exactOptional(),
      }),
    )
    .output(
      z.object({
        usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
        time: z
          .float32()
          .meta({ description: 'Time spent to process this request', examples: [0.002] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
        result: TelemetryDataSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
