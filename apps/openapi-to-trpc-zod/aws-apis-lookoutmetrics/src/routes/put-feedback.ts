import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        AnomalyGroupTimeSeriesFeedback: z
          .object({
            AnomalyGroupId: z
              .intersection(
                UUIDSchema,
                z.any().meta({ description: 'The ID of the anomaly group.' }),
              )
              .exactOptional(),
            TimeSeriesId: z
              .intersection(
                TimeSeriesIdSchema,
                z.any().meta({ description: 'The ID of the metric.' }),
              )
              .exactOptional(),
            IsAnomaly: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({ description: 'Feedback on whether the metric is a legitimate anomaly.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Feedback for an anomalous metric.' }),
      }),
    )
    .output(PutFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
