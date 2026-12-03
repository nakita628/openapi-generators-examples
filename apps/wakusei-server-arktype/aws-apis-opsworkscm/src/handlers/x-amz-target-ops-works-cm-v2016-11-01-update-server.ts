import { os } from '@orpc/server'
import { UpdateServerRequestSchema, UpdateServerResponseSchema } from '../components'

export const postXAmzTargetOpsWorksCMV20161101UpdateServer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer',
    description: '<p> Updates settings for a server. </p> <p> This operation is synchronous. </p>',
    successDescription: 'Success',
  })
  .input(UpdateServerRequestSchema)
  .output(UpdateServerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
