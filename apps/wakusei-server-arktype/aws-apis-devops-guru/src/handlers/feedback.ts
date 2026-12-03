import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'InsightId?': type('string')
        .and(/^[\w-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(' The ID of the insight for which the feedback was provided. '),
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
    type({
      'InsightFeedback?': type({
        'Id?': type(InsightIdSchema).and(type('unknown').describe(' The insight feedback ID. ')),
        'Feedback?': type(InsightFeedbackOptionSchema).and(
          type('unknown').describe(' The feedback provided by the customer. '),
        ),
      }).describe(' Information about insight feedback received from a customer. '),
    }),
  )
  .output(PutFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
