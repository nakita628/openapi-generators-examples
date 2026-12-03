import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ImportApplicationUsageResultSchema,
  S3BucketRegionSchema,
  S3BucketSchema,
  S3KeySchema,
} from '../components'

export const postImportApplicationUsage = os
  .route({
    method: 'POST',
    path: '/importApplicationUsage',
    description:
      '<p>Ingests application usage data from Amazon Simple Storage Service (Amazon S3).</p> <p>The data must already exist in the S3 location. As part of the action, AWS Application Cost Profiler copies the object from your S3 bucket to an S3 bucket owned by Amazon for processing asynchronously.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      sourceS3Location: z
        .object({
          bucket: z
            .intersection(S3BucketSchema, z.any().meta({ description: 'Name of the bucket.' }))
            .exactOptional(),
          key: z
            .intersection(S3KeySchema, z.any().meta({ description: 'Key of the object.' }))
            .exactOptional(),
          region: z
            .intersection(
              S3BucketRegionSchema,
              z
                .any()
                .meta({
                  description:
                    'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
        }),
    }),
  )
  .output(ImportApplicationUsageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
