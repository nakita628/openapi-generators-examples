import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeRecommendationFeedbackResponseSchema,
  ListRecommendationFeedbackResponseSchema,
  PutRecommendationFeedbackResponseSchema,
  ReactionSchema,
  RecommendationIdSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const feedbackRouter = t.router({
  getFeedbackCodeReviewArnRecommendationId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedbackCodeReviewArnRecommendationFeedback: t.procedure
    .input(
      z.object({
        NextToken: z.string().min(1).max(2048).exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        CodeReviewArn: z
          .string()
          .regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/)
          .min(1)
          .max(1600),
        UserIds: z.array(UserIdSchema).min(1).max(100).exactOptional(),
        RecommendationIds: z.array(RecommendationIdSchema).min(1).max(100).exactOptional(),
      }),
    )
    .output(ListRecommendationFeedbackResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeedback: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
