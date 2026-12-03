import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetDataQualityMetricsResponseSchema } from '../components'

export const postGetDataQualityMetrics = os
  .route({
    method: 'POST',
    path: '/GetDataQualityMetrics',
    description: 'Returns details about the requested data quality metrics.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description(
          'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
        ),
      ),
      MetricSetArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of a specific data quality metric set.'),
        ),
      ),
    }),
  )
  .output(GetDataQualityMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
