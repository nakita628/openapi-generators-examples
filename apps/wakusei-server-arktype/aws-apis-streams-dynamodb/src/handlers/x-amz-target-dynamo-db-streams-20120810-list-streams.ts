import { os } from '@orpc/server'
import { ListStreamsInputSchema, ListStreamsOutputSchema } from '../components'

export const postXAmzTargetDynamoDBStreams20120810ListStreams = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDBStreams_20120810.ListStreams',
    description:
      '<p>Returns an array of stream ARNs associated with the current account and endpoint. If the <code>TableName</code> parameter is present, then <code>ListStreams</code> will return only the streams ARNs for that table.</p> <note> <p>You can call <code>ListStreams</code> at a maximum rate of 5 times per second.</p> </note>',
    successDescription: 'Success',
  })
  .input(ListStreamsInputSchema)
  .output(ListStreamsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
