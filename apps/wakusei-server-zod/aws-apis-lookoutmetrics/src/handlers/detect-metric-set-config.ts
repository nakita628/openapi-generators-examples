import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AutoDetectionS3SourceConfigSchema,
  DetectMetricSetConfigResponseSchema,
} from '../components'

export const postDetectMetricSetConfig = os
  .route({
    method: 'POST',
    path: '/DetectMetricSetConfig',
    description: "Detects an Amazon S3 dataset's file format, interval, and offset.",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
