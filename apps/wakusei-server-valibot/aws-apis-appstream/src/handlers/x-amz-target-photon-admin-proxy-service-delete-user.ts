import { os } from '@orpc/server'
import { DeleteUserRequestSchema, DeleteUserResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDeleteUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteUser',
    description: 'Deletes a user from the user pool.',
    successDescription: 'Success',
  })
  .input(DeleteUserRequestSchema)
  .output(DeleteUserResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
