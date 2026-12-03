import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      CodeReviewArn: z
        .string()
        .regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .min(1)
        .max(1600),
      RecommendationId: z.string().min(1).max(64),
      UserId: z.string().min(1).max(256).exactOptional(),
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
    z.object({
      CodeReviewArn: z
        .string()
        .regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .min(1)
        .max(1600),
      NextToken: z.string().min(1).max(2048).exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      UserIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserIdSchema).min(1).max(100),
        )
        .exactOptional(),
      RecommendationIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(RecommendationIdSchema).min(1).max(100),
        )
        .exactOptional(),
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
    z.object({
      CodeReviewArn: z
        .string()
        .regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
        .min(1)
        .max(1600)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CodeReview.html">CodeReview</a> object. ',
        }),
      RecommendationId: z
        .string()
        .min(1)
        .max(64)
        .meta({
          description:
            'The recommendation ID that can be used to track the provided recommendations and then to collect the feedback.',
        }),
      Reactions: z
        .array(ReactionSchema)
        .min(0)
        .max(1)
        .meta({
          description:
            'List for storing reactions. Reactions are utf-8 text code for emojis. If you send an empty list it clears all your feedback.',
        }),
    }),
  )
  .output(PutRecommendationFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
