import { os } from '@orpc/server'
import { AddTagsToStreamInputSchema } from '../components'

export const postXAmzTargetKinesis20131202AddTagsToStream = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.AddTagsToStream',
    description:
      '<p>Adds or updates tags for the specified Kinesis data stream. You can assign up to 50 tags to a data stream.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note> <p>If tags have already been assigned to the stream, <code>AddTagsToStream</code> overwrites any existing tags that correspond to the specified tag keys.</p> <p> <a>AddTagsToStream</a> has a limit of five transactions per second per account.</p>',
    successDescription: 'Success',
  })
  .input(AddTagsToStreamInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
