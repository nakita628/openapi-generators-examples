import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AutoDetectionS3SourceConfigSchema,
  DetectMetricSetConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const DetectMetricSetConfigRouter = t.router({
  postDetectMetricSetConfig: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
