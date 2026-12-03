import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedback: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
