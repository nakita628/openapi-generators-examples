import { os } from '@orpc/server'
import { DescribeLimitsInputSchema, DescribeLimitsOutputSchema } from '../components'

export const postXAmzTargetKinesis20131202DescribeLimits = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.DescribeLimits',
    description:
      '<p>Describes the shard limits and usage for the account.</p> <p>If you update your account limits, the old limits might be returned for a few minutes.</p> <p>This operation has a limit of one transaction per second per account.</p>',
    successDescription: 'Success',
  })
  .input(DescribeLimitsInputSchema)
  .output(DescribeLimitsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
