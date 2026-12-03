import { os } from '@orpc/server'
import { UntagResourceRequestSchema } from '../components'

export const postXAmzTargetLogs20140328UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.UntagResource',
    description: 'Removes one or more tags from the specified resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
