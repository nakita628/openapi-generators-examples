import { os } from '@orpc/server'
import { DescribeTimeToLiveInputSchema, DescribeTimeToLiveOutputSchema } from '../components'

export const postXAmzTargetDynamoDB20120810DescribeTimeToLive = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive',
    description: 'Gives a description of the Time to Live (TTL) status on the specified table. ',
    successDescription: 'Success',
  })
  .input(DescribeTimeToLiveInputSchema)
  .output(DescribeTimeToLiveOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
