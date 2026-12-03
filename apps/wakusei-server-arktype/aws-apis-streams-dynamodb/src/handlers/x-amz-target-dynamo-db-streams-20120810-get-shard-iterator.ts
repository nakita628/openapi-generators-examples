import { os } from '@orpc/server'
import { GetShardIteratorInputSchema, GetShardIteratorOutputSchema } from '../components'

export const postXAmzTargetDynamoDBStreams20120810GetShardIterator = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator',
    description:
      '<p>Returns a shard iterator. A shard iterator provides information about how to retrieve the stream records from within a shard. Use the shard iterator in a subsequent <code>GetRecords</code> request to read the stream records from the shard.</p> <note> <p>A shard iterator expires 15 minutes after it is returned to the requester.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetShardIteratorInputSchema)
  .output(GetShardIteratorOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
