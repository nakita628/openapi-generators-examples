import { os } from '@orpc/server'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

export const postXAmzTargetAWSStepFunctionsTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSStepFunctions.TagResource',
    description:
      '<p>Add a tag to a Step Functions resource.</p> <p>An array of key-value pairs. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>, and <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_iam-tags.html">Controlling Access Using IAM Tags</a>.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
    successDescription: 'Success',
  })
  .input(TagResourceInputSchema)
  .output(TagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
