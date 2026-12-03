import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      CodeReviewArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(1600),
      ),
      RecommendationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      UserId: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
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
    v.object({
      CodeReviewArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(1600),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      UserIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UserIdSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
      ),
      RecommendationIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RecommendationIdSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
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
    v.object({
      CodeReviewArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
        ),
      ),
      RecommendationId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
        ),
      ),
      Reactions: v.pipe(
        v.pipe(v.array(ReactionSchema), v.minLength(0), v.maxLength(1)),
        v.description(
          'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
        ),
      ),
    }),
  )
  .output(PutRecommendationFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
