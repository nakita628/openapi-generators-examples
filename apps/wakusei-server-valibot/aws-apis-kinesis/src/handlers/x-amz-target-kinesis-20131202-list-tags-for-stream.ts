import { os } from '@orpc/server'
import { ListTagsForStreamInputSchema, ListTagsForStreamOutputSchema } from '../components'

export const postXAmzTargetKinesis20131202ListTagsForStream = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.ListTagsForStream',
    description:
      '<p>Lists the tags for the specified Kinesis data stream. This operation has a limit of five transactions per second per account.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note>',
    successDescription: 'Success',
  })
  .input(ListTagsForStreamInputSchema)
  .output(ListTagsForStreamOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
