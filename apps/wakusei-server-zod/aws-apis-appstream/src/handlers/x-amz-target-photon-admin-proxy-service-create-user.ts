import { os } from '@orpc/server'
import { CreateUserRequestSchema, CreateUserResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceCreateUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.CreateUser',
    description: 'Creates a new user in the user pool.',
    successDescription: 'Success',
  })
  .input(CreateUserRequestSchema)
  .output(CreateUserResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
