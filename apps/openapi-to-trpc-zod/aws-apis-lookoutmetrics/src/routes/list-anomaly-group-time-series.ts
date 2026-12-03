import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAnomalyGroupTimeSeriesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyGroupTimeSeriesRouter = t.router({
  postListAnomalyGroupTimeSeries: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        AnomalyGroupId: z
          .string()
          .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
          .max(63)
          .meta({ description: 'The ID of the anomaly group.' }),
        MetricName: z
          .string()
          .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
          .max(256)
          .meta({ description: 'The name of the measure field.' }),
      }),
    )
    .output(ListAnomalyGroupTimeSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
