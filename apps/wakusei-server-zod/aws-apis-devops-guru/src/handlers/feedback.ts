import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeFeedbackResponseSchema,
  InsightFeedbackOptionSchema,
  InsightIdSchema,
  PutFeedbackResponseSchema,
} from '../components'

export const postFeedback = os
  .route({
    method: 'POST',
    path: '/feedback',
    description:
      ' Returns the most recent feedback submitted in the current Amazon Web Services account and Region. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InsightId: z
        .string()
        .regex(/^[\w-]*$/)
        .min(1)
        .max(100)
        .meta({ description: ' The ID of the insight for which the feedback was provided. ' })
        .exactOptional(),
    }),
  )
  .output(DescribeFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFeedback = os
  .route({
    method: 'PUT',
    path: '/feedback',
    description: ' Collects customer feedback about the specified insight. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InsightFeedback: z
        .object({
          Id: z
            .intersection(
              InsightIdSchema,
              z.any().meta({ description: ' The insight feedback ID. ' }),
            )
            .exactOptional(),
          Feedback: z
            .intersection(
              InsightFeedbackOptionSchema,
              z.any().meta({ description: ' The feedback provided by the customer. ' }),
            )
            .exactOptional(),
        })
        .meta({ description: ' Information about insight feedback received from a customer. ' })
        .exactOptional(),
    }),
  )
  .output(PutFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
