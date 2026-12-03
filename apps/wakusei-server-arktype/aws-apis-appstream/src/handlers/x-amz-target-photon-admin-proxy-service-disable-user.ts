import { os } from '@orpc/server'
import { DisableUserRequestSchema, DisableUserResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDisableUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DisableUser',
    description:
      "Disables the specified user in the user pool. Users can't sign in to AppStream 2.0 until they are re-enabled. This action does not delete the user. ",
    successDescription: 'Success',
  })
  .input(DisableUserRequestSchema)
  .output(DisableUserResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
