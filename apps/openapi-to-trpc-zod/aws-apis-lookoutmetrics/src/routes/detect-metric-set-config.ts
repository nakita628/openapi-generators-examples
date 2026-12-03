import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AutoDetectionS3SourceConfigSchema,
  DetectMetricSetConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const DetectMetricSetConfigRouter = t.router({
  postDetectMetricSetConfig: t.procedure
    .input(
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'An anomaly detector ARN.' }),
        AutoDetectionMetricSource: z
          .object({
            S3SourceConfig: z
              .intersection(
                AutoDetectionS3SourceConfigSchema,
                z.any().meta({ description: "The source's source config." }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An auto detection metric source.' }),
      }),
    )
    .output(DetectMetricSetConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
