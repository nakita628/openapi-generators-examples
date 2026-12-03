import { os } from '@orpc/server'
import { ExpireSessionRequestSchema, ExpireSessionResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceExpireSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.ExpireSession',
    description: 'Immediately stops the specified streaming session.',
    successDescription: 'Success',
  })
  .input(ExpireSessionRequestSchema)
  .output(ExpireSessionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
