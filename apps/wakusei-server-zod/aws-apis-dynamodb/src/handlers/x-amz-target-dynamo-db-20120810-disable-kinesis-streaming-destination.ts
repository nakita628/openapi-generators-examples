import { os } from '@orpc/server'
import {
  KinesisStreamingDestinationInputSchema,
  KinesisStreamingDestinationOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810DisableKinesisStreamingDestination = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination',
    description:
      'Stops replication from the DynamoDB table to the Kinesis data stream. This is done without deleting either of the resources.',
    successDescription: 'Success',
  })
  .input(KinesisStreamingDestinationInputSchema)
  .output(KinesisStreamingDestinationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
