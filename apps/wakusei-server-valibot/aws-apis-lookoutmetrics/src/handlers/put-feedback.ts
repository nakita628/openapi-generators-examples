import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
      ),
      AnomalyGroupTimeSeriesFeedback: v.pipe(
        v.partial(
          v.object({
            AnomalyGroupId: v.intersect([
              UUIDSchema,
              v.pipe(v.any(), v.description('The ID of the anomaly group.')),
            ]),
            TimeSeriesId: v.intersect([
              TimeSeriesIdSchema,
              v.pipe(v.any(), v.description('The ID of the metric.')),
            ]),
            IsAnomaly: v.intersect([
              BooleanSchema,
              v.pipe(
                v.any(),
                v.description('Feedback on whether the metric is a legitimate anomaly.'),
              ),
            ]),
          }),
        ),
        v.description('Feedback for an anomalous metric.'),
      ),
    }),
  )
  .output(PutFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
