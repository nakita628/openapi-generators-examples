import { os } from '@orpc/server'
import * as z from 'zod'
import { GetDataQualityMetricsResponseSchema } from '../components'

export const postGetDataQualityMetrics = os
  .route({
    method: 'POST',
    path: '/GetDataQualityMetrics',
    description: 'Returns details about the requested data quality metrics.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
