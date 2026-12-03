import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('An anomaly detector ARN.'),
      AutoDetectionMetricSource: type({
        'S3SourceConfig?': type(AutoDetectionS3SourceConfigSchema).and(
          type('unknown').describe("The source's source config."),
        ),
      }).describe('An auto detection metric source.'),
    }),
  )
  .output(DetectMetricSetConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
