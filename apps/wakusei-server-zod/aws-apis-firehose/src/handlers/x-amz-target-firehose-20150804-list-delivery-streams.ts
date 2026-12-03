import { os } from '@orpc/server'
import { ListDeliveryStreamsInputSchema, ListDeliveryStreamsOutputSchema } from '../components'

export const postXAmzTargetFirehose20150804ListDeliveryStreams = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Firehose_20150804.ListDeliveryStreams',
    description:
      '<p>Lists your delivery streams in alphabetical order of their names.</p> <p>The number of delivery streams might be too large to return using a single call to <code>ListDeliveryStreams</code>. You can limit the number of delivery streams returned, using the <code>Limit</code> parameter. To determine whether there are more delivery streams to list, check the value of <code>HasMoreDeliveryStreams</code> in the output. If there are more delivery streams to list, you can request them by calling this operation again and setting the <code>ExclusiveStartDeliveryStreamName</code> parameter to the name of the last delivery stream returned in the last call.</p>',
    successDescription: 'Success',
  })
  .input(ListDeliveryStreamsInputSchema)
  .output(ListDeliveryStreamsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
