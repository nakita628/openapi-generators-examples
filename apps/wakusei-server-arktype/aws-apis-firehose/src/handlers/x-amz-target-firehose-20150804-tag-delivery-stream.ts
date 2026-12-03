import { os } from '@orpc/server'
import { TagDeliveryStreamInputSchema, TagDeliveryStreamOutputSchema } from '../components'

export const postXAmzTargetFirehose20150804TagDeliveryStream = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Firehose_20150804.TagDeliveryStream',
    description:
      '<p>Adds or updates tags for the specified delivery stream. A tag is a key-value pair that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Tags are metadata. For example, you can add friendly names and descriptions or other types of information that can help you distinguish the delivery stream. For more information about tags, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>. </p> <p>Each delivery stream can have up to 50 tags. </p> <p>This operation has a limit of five transactions per second per account. </p>',
    successDescription: 'Success',
  })
  .input(TagDeliveryStreamInputSchema)
  .output(TagDeliveryStreamOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
