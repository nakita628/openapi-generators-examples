import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeRecommendationFeedbackResponseSchema,
  ListRecommendationFeedbackResponseSchema,
  PutRecommendationFeedbackResponseSchema,
  ReactionSchema,
  RecommendationIdSchema,
  UserIdSchema,
} from '../components'

export const getFeedbackCodeReviewArnRecommendationId = os
  .route({
    method: 'GET',
    path: '/feedback/{CodeReviewArn}#RecommendationId',
    description: 'Describes the customer feedback for a CodeGuru Reviewer recommendation.',
    successDescription: 'Success',
  })
  .input(
    type({
      CodeReviewArn: type('string')
        .and(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      RecommendationId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'UserId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(DescribeRecommendationFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeedbackCodeReviewArnRecommendationFeedback = os
  .route({
    method: 'GET',
    path: '/feedback/{CodeReviewArn}/RecommendationFeedback',
    description:
      'Returns a list of <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RecommendationFeedbackSummary.html">RecommendationFeedbackSummary</a> objects that contain customer recommendation feedback for all CodeGuru Reviewer users.',
    successDescription: 'Success',
  })
  .input(
    type({
      CodeReviewArn: type('string')
        .and(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'UserIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UserIdSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      'RecommendationIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(RecommendationIdSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
    }),
  )
  .output(ListRecommendationFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFeedback = os
  .route({
    method: 'PUT',
    path: '/feedback',
    description:
      'Stores customer feedback for a CodeGuru Reviewer recommendation. When this API is called again with different reactions the previous feedback is overwritten.',
    successDescription: 'Success',
  })
  .input(
    type({
      CodeReviewArn: type('string')
        .and(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
        ),
      RecommendationId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
        ),
      Reactions: type(type(ReactionSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe(
          'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
        ),
    }),
  )
  .output(PutRecommendationFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
