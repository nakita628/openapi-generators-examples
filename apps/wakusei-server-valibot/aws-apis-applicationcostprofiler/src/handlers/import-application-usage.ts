import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      sourceS3Location: v.pipe(
        v.partial(
          v.object({
            bucket: v.intersect([
              S3BucketSchema,
              v.pipe(v.any(), v.description('Name of the bucket.')),
            ]),
            key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('Key of the object.'))]),
            region: v.intersect([
              S3BucketRegionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
        ),
      ),
    }),
  )
  .output(ImportApplicationUsageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
