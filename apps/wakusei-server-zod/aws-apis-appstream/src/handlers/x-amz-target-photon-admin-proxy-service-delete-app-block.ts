import { os } from '@orpc/server'
import { DeleteAppBlockRequestSchema, DeleteAppBlockResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDeleteAppBlock = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock',
    description: 'Deletes an app block.',
    successDescription: 'Success',
  })
  .input(DeleteAppBlockRequestSchema)
  .output(DeleteAppBlockResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
