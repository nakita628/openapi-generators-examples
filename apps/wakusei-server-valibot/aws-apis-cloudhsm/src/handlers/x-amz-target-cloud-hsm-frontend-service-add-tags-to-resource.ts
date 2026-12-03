import { os } from '@orpc/server'
import { AddTagsToResourceRequestSchema, AddTagsToResourceResponseSchema } from '../components'

export const postXAmzTargetCloudHsmFrontendServiceAddTagsToResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CloudHsmFrontendService.AddTagsToResource',
    description:
      '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Adds or overwrites one or more tags for the specified AWS CloudHSM resource.</p> <p>Each tag consists of a key and a value. Tag keys must be unique to each resource.</p>',
    successDescription: 'Success',
  })
  .input(AddTagsToResourceRequestSchema)
  .output(AddTagsToResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
