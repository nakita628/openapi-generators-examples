import { os } from '@orpc/server'
import {
  ListTagsForDeliveryStreamInputSchema,
  ListTagsForDeliveryStreamOutputSchema,
} from '../components'

export const postXAmzTargetFirehose20150804ListTagsForDeliveryStream = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream',
    description:
      'Lists the tags for the specified delivery stream. This operation has a limit of five transactions per second per account. ',
    successDescription: 'Success',
  })
  .input(ListTagsForDeliveryStreamInputSchema)
  .output(ListTagsForDeliveryStreamOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
