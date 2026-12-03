import { os } from '@orpc/server'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006TagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.TagResource',
    description:
      ' Associates the list of tags in the input <code>Tags</code> parameter with the resource identified by the <code>ResourceArn</code> input parameter. ',
    successDescription: 'Success',
  })
  .input(TagResourceInputSchema)
  .output(TagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
