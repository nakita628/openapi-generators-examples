import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeFeedbackResponseSchema,
  InsightFeedbackOptionSchema,
  InsightIdSchema,
  PutFeedbackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const feedbackRouter = t.router({
  putFeedback: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedback: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
