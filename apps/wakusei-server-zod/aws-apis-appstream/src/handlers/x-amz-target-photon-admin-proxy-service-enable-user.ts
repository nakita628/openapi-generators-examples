import { os } from '@orpc/server'
import { EnableUserRequestSchema, EnableUserResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceEnableUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.EnableUser',
    description:
      'Enables a user in the user pool. After being enabled, users can sign in to AppStream 2.0 and open applications from the stacks to which they are assigned.',
    successDescription: 'Success',
  })
  .input(EnableUserRequestSchema)
  .output(EnableUserResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
