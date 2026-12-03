import { os } from '@orpc/server'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720TagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.TagResource',
    description:
      '<p>Tag a resource. A tag is a key-value pair of metadata that you associate with an Proton resource.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(TagResourceInputSchema)
  .output(TagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
