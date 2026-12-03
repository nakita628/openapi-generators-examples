import { os } from '@orpc/server'
import {
  KinesisStreamingDestinationInputSchema,
  KinesisStreamingDestinationOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810EnableKinesisStreamingDestination = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination',
    description:
      "Starts table data replication to the specified Kinesis data stream at a timestamp chosen during the enable workflow. If this operation doesn't return results immediately, use DescribeKinesisStreamingDestination to check if streaming to the Kinesis data stream is ACTIVE.",
    successDescription: 'Success',
  })
  .input(KinesisStreamingDestinationInputSchema)
  .output(KinesisStreamingDestinationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
