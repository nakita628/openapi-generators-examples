import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetDataQualityMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const GetDataQualityMetricsRouter = t.router({
  postGetDataQualityMetrics: t.procedure
    .input(
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
          }),
        MetricSetArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({
            description: 'The Amazon Resource Name (ARN) of a specific data quality metric set.',
          })
          .exactOptional(),
      }),
    )
    .output(GetDataQualityMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
