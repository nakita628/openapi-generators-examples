import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  PutFeedbackResponseSchema,
  TimeSeriesIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const PutFeedbackRouter = t.router({
  postPutFeedback: t.procedure
    .input(
      v.object({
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
              IsAnomaly: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Feedback on whether the metric is a legitimate anomaly.'),
                ),
              ]),
            }),
          ),
          v.description('Feedback for an anomalous metric.'),
        ),
      }),
    )
    .output(PutFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
