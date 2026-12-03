import { os } from '@orpc/server'
import { UntagResourceInputSchema, UntagResourceOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.UntagResource',
    description: 'Removes tags from an Amazon Web Services resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceInputSchema)
  .output(UntagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
