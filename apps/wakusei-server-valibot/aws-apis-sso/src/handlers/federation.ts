import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetRoleCredentialsResponseSchema } from '../components'

export const getFederationCredentialsRoleNameAccountIdXAmzSsoBearerToken = os
  .route({
    method: 'GET',
    path: '/federation/credentials#role_name&account_id&x-amz-sso_bearer_token',
    description:
      'Returns the STS short-term credentials for a given role name that is assigned to the user.',
    successDescription: 'Success',
  })
  .input(v.object({ role_name: v.string(), account_id: v.string() }))
  .output(GetRoleCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
