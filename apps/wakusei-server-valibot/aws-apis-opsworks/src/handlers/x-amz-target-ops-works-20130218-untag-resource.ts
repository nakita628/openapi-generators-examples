import { os } from '@orpc/server'
import { UntagResourceRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.UntagResource',
    description: 'Removes tags from a specified stack or layer.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
