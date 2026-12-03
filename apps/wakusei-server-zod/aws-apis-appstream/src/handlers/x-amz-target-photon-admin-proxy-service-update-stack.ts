import { os } from '@orpc/server'
import { UpdateStackRequestSchema, UpdateStackResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceUpdateStack = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.UpdateStack',
    description: 'Updates the specified fields for the specified stack.',
    successDescription: 'Success',
  })
  .input(UpdateStackRequestSchema)
  .output(UpdateStackResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
