import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetFeedbackResponseSchema, TimeSeriesIdSchema, UUIDSchema } from '../components'

const t = initTRPC.create()

export const GetFeedbackRouter = t.router({
  postGetFeedback: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
          })
          .meta({ description: 'An anomalous metric in an anomaly group.' }),
      }),
    )
    .output(GetFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
