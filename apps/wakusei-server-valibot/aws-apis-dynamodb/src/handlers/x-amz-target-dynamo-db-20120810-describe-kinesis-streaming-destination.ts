import { os } from '@orpc/server'
import {
  DescribeKinesisStreamingDestinationInputSchema,
  DescribeKinesisStreamingDestinationOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestination = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination',
    description: 'Returns information about the status of Kinesis streaming.',
    successDescription: 'Success',
  })
  .input(DescribeKinesisStreamingDestinationInputSchema)
  .output(DescribeKinesisStreamingDestinationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
