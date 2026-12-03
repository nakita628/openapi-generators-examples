import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAnomalyGroupTimeSeriesResponseSchema } from '../components'

export const postListAnomalyGroupTimeSeries = os
  .route({
    method: 'POST',
    path: '/ListAnomalyGroupTimeSeries',
    description: 'Gets a list of anomalous metrics for a measure in an anomaly group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
      ),
      AnomalyGroupId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
          v.maxCodePoints(63),
        ),
        v.description('The ID of the anomaly group.'),
      ),
      MetricName: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/), v.maxCodePoints(256)),
        v.description('The name of the measure field.'),
      ),
    }),
  )
  .output(ListAnomalyGroupTimeSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
