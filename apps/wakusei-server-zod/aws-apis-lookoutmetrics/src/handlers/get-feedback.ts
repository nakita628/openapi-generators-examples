import { os } from '@orpc/server'
import * as z from 'zod'
import { GetFeedbackResponseSchema, TimeSeriesIdSchema, UUIDSchema } from '../components'

export const postGetFeedback = os
  .route({
    method: 'POST',
    path: '/GetFeedback',
    description: 'Get feedback for an anomaly group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
        })
        .meta({ description: 'An anomalous metric in an anomaly group.' }),
    }),
  )
  .output(GetFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
