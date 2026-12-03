import { os } from '@orpc/server'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709TagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.TagResource',
    description:
      'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource. ',
    successDescription: 'Success',
  })
  .input(TagResourceInputSchema)
  .output(TagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
