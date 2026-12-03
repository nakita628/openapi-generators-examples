import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        InsightId: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(' The ID of the insight for which the feedback was provided. '),
        ),
      }),
    ),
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
    v.partial(
      v.object({
        InsightFeedback: v.pipe(
          v.partial(
            v.object({
              Id: v.intersect([
                InsightIdSchema,
                v.pipe(v.any(), v.description(' The insight feedback ID. ')),
              ]),
              Feedback: v.intersect([
                InsightFeedbackOptionSchema,
                v.pipe(v.any(), v.description(' The feedback provided by the customer. ')),
              ]),
            }),
          ),
          v.description(' Information about insight feedback received from a customer. '),
        ),
      }),
    ),
  )
  .output(PutFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
