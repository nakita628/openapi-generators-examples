import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetRoleCredentialsResponseSchema } from '../components'

export const getFederationCredentialsRoleNameAccountIdXAmzSsoBearerToken = os
  .route({
    method: 'GET',
    path: '/federation/credentials#role_name&account_id&x-amz-sso_bearer_token',
    description:
      'Returns the STS short-term credentials for a given role name that is assigned to the user.',
    successDescription: 'Success',
  })
  .input(type({ role_name: type('string'), account_id: type('string') }))
  .output(GetRoleCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
