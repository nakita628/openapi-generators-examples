import { os } from '@orpc/server'
import { UntagDeliveryStreamInputSchema, UntagDeliveryStreamOutputSchema } from '../components'

export const postXAmzTargetFirehose20150804UntagDeliveryStream = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Firehose_20150804.UntagDeliveryStream',
    description:
      "<p>Removes tags from the specified delivery stream. Removed tags are deleted, and you can't recover them after this operation successfully completes.</p> <p>If you specify a tag that doesn't exist, the operation ignores it.</p> <p>This operation has a limit of five transactions per second per account. </p>",
    successDescription: 'Success',
  })
  .input(UntagDeliveryStreamInputSchema)
  .output(UntagDeliveryStreamOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
