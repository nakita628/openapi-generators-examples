import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetDataQualityMetricsResponseSchema } from '../components'

export const postGetDataQualityMetrics = os
  .route({
    method: 'POST',
    path: '/GetDataQualityMetrics',
    description: 'Returns details about the requested data quality metrics.',
    successDescription: 'Success',
  })
  .input(
    type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
        ),
      'MetricSetArn?': type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of a specific data quality metric set.'),
    }),
  )
  .output(GetDataQualityMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
