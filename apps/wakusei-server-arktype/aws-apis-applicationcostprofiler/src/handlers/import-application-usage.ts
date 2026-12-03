import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      sourceS3Location: type({
        'bucket?': type(S3BucketSchema).and(type('unknown').describe('Name of the bucket.')),
        'key?': type(S3KeySchema).and(type('unknown').describe('Key of the object.')),
        'region?': type(S3BucketRegionSchema).and(
          type('unknown').describe(
            'Region of the bucket. Only required for Regions that are disabled by default. For more infomration about Regions that are disabled by default, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande-manage.html#rande-manage-enable"> Enabling a Region</a> in the <i>AWS General Reference guide</i>.',
          ),
        ),
      }).describe(
        'Represents the Amazon Simple Storage Service (Amazon S3) location where usage data is read from.',
      ),
    }),
  )
  .output(ImportApplicationUsageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
