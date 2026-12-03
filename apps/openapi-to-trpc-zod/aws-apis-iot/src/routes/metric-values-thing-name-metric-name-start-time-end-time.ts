import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListMetricValuesResponseSchema } from '../components'

const t = initTRPC.create()

export const metricValuesThingNameMetricNameStartTimeEndTimeRouter = t.router({
  getMetricValuesThingNameMetricNameStartTimeEndTime: t.procedure
    .input(
      z.object({
        thingName: z.string().min(1).max(128),
        metricName: z.string(),
        dimensionName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        dimensionValueOperator: z.enum(['IN', 'NOT_IN']).exactOptional(),
        startTime: z.iso.datetime({ offset: true }),
        endTime: z.iso.datetime({ offset: true }),
        maxResults: z.int().min(1).max(250).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListMetricValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
