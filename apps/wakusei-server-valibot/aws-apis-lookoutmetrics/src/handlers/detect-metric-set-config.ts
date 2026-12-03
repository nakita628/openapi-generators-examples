import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('An anomaly detector ARN.'),
      ),
      AutoDetectionMetricSource: v.pipe(
        v.partial(
          v.object({
            S3SourceConfig: v.intersect([
              AutoDetectionS3SourceConfigSchema,
              v.pipe(v.any(), v.description("The source's source config.")),
            ]),
          }),
        ),
        v.description('An auto detection metric source.'),
      ),
    }),
  )
  .output(DetectMetricSetConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
