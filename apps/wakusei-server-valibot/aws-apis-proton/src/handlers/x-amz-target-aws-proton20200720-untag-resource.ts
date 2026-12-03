import { os } from '@orpc/server'
import { UntagResourceInputSchema, UntagResourceOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.UntagResource',
    description:
      '<p>Remove a customer tag from a resource. A tag is a key-value pair of metadata associated with an Proton resource.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(UntagResourceInputSchema)
  .output(UntagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
