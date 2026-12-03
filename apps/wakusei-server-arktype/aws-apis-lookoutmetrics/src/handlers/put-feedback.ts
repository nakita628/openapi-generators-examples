import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  PutFeedbackResponseSchema,
  TimeSeriesIdSchema,
  UUIDSchema,
} from '../components'

export const postPutFeedback = os
  .route({
    method: 'POST',
    path: '/PutFeedback',
    description: 'Add feedback for an anomalous metric.',
    successDescription: 'Success',
  })
  .input(
    type({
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
        'IsAnomaly?': type(BooleanSchema).and(
          type('unknown').describe('Feedback on whether the metric is a legitimate anomaly.'),
        ),
      }).describe('Feedback for an anomalous metric.'),
    }),
  )
  .output(PutFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
