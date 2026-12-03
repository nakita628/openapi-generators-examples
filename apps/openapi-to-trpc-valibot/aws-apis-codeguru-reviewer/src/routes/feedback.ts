import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedbackCodeReviewArnRecommendationFeedback: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        CodeReviewArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws[^:\s]*:codeguru-reviewer:[^:\s]+:[\d]{12}:[a-z-]+:[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        UserIds: v.optional(v.pipe(v.array(UserIdSchema), v.minLength(1), v.maxLength(100))),
        RecommendationIds: v.optional(
          v.pipe(v.array(RecommendationIdSchema), v.minLength(1), v.maxLength(100)),
        ),
      }),
    )
    .output(ListRecommendationFeedbackResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeedback: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
