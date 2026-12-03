import { os } from '@orpc/server'
import { RemoveTagsFromStreamInputSchema } from '../components'

export const postXAmzTargetKinesis20131202RemoveTagsFromStream = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream',
    description:
      '<p>Removes tags from the specified Kinesis data stream. Removed tags are deleted and cannot be recovered after this operation successfully completes.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note> <p>If you specify a tag that does not exist, it is ignored.</p> <p> <a>RemoveTagsFromStream</a> has a limit of five transactions per second per account.</p>',
    successDescription: 'Success',
  })
  .input(RemoveTagsFromStreamInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
