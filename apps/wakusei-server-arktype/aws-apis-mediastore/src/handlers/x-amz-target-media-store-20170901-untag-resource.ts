import { os } from '@orpc/server'
import { UntagResourceInputSchema, UntagResourceOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.UntagResource',
    description:
      'Removes tags from the specified container. You can specify one or more tags to remove. ',
    successDescription: 'Success',
  })
  .input(UntagResourceInputSchema)
  .output(UntagResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
