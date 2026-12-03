import { os } from '@orpc/server'
import * as z from 'zod'
import { TelemetryDataSchema, UsageSchema } from '../components'

export const getTelemetry = os
  .route({
    method: 'GET',
    path: '/telemetry',
    tags: ['Service'],
    summary: 'Collect telemetry data',
    description:
      'Collect telemetry data including app info, system info, collections info, cluster info, configs and statistics',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      anonymize: z.stringbool().exactOptional(),
      details_level: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      per_collection: z.stringbool().exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(60)
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
