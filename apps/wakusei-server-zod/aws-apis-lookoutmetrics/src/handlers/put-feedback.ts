import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
      AnomalyGroupTimeSeriesFeedback: z
        .object({
          AnomalyGroupId: z
            .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the anomaly group.' }))
            .exactOptional(),
          TimeSeriesId: z
            .intersection(
              TimeSeriesIdSchema,
              z.any().meta({ description: 'The ID of the metric.' }),
            )
            .exactOptional(),
          IsAnomaly: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({ description: 'Feedback on whether the metric is a legitimate anomaly.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Feedback for an anomalous metric.' }),
    }),
  )
  .output(PutFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
