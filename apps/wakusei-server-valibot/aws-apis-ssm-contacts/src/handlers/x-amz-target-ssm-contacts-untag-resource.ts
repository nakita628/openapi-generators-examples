import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResultSchema } from '../components'

export const postXAmzTargetSSMContactsUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.UntagResource',
    description: 'Removes tags from the specified resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
