import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetFeedbackResponseSchema, TimeSeriesIdSchema, UUIDSchema } from '../components'

const t = initTRPC.create()

export const GetFeedbackRouter = t.router({
  postGetFeedback: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The Amazon Resource Name (ARN) of the anomaly detector.'),
        ),
        AnomalyGroupTimeSeriesFeedback: v.pipe(
          v.partial(
            v.object({
              AnomalyGroupId: v.intersect([
                UUIDSchema,
                v.pipe(v.any(), v.description('The ID of the anomaly group.')),
              ]),
              TimeSeriesId: v.intersect([
                TimeSeriesIdSchema,
                v.pipe(v.any(), v.description('The ID of the metric.')),
              ]),
            }),
          ),
          v.description('An anomalous metric in an anomaly group.'),
        ),
      }),
    )
    .output(GetFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
