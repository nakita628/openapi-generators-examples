import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetFeedbackResponseSchema, TimeSeriesIdSchema, UUIDSchema } from '../components'

export const postGetFeedback = os
  .route({
    method: 'POST',
    path: '/GetFeedback',
    description: 'Get feedback for an anomaly group.',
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
          }),
        ),
        v.description('An anomalous metric in an anomaly group.'),
      ),
    }),
  )
  .output(GetFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
