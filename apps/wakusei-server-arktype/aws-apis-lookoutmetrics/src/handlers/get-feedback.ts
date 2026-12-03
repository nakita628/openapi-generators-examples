import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetFeedbackResponseSchema, TimeSeriesIdSchema, UUIDSchema } from '../components'

export const postGetFeedback = os
  .route({
    method: 'POST',
    path: '/GetFeedback',
    description: 'Get feedback for an anomaly group.',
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
      AnomalyGroupTimeSeriesFeedback: type({
        'AnomalyGroupId?': type(UUIDSchema).and(
          type('unknown').describe('The ID of the anomaly group.'),
        ),
        'TimeSeriesId?': type(TimeSeriesIdSchema).and(
          type('unknown').describe('The ID of the metric.'),
        ),
      }).describe('An anomalous metric in an anomaly group.'),
    }),
  )
  .output(GetFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
