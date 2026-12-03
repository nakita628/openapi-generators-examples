import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAnomalyGroupTimeSeriesResponseSchema } from '../components'

export const postListAnomalyGroupTimeSeries = os
  .route({
    method: 'POST',
    path: '/ListAnomalyGroupTimeSeries',
    description: 'Gets a list of anomalous metrics for a measure in an anomaly group.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      AnomalyGroupId: type('string')
        .and(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The ID of the anomaly group.'),
      MetricName: type('string')
        .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the measure field.'),
    }),
  )
  .output(ListAnomalyGroupTimeSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
