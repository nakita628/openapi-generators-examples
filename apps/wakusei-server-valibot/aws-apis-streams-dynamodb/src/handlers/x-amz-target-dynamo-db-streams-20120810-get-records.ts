import { os } from '@orpc/server'
import { GetRecordsInputSchema, GetRecordsOutputSchema } from '../components'

export const postXAmzTargetDynamoDBStreams20120810GetRecords = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDBStreams_20120810.GetRecords',
    description:
      '<p>Retrieves the stream records from a given shard.</p> <p>Specify a shard iterator using the <code>ShardIterator</code> parameter. The shard iterator specifies the position in the shard from which you want to start reading stream records sequentially. If there are no stream records available in the portion of the shard that the iterator points to, <code>GetRecords</code> returns an empty list. Note that it might take multiple calls to get to a portion of the shard that contains stream records.</p> <note> <p> <code>GetRecords</code> can retrieve a maximum of 1 MB of data or 1000 stream records, whichever comes first.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetRecordsInputSchema)
  .output(GetRecordsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
