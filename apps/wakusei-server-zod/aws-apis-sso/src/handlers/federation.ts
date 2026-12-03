import { os } from '@orpc/server'
import * as z from 'zod'
import { GetRoleCredentialsResponseSchema } from '../components'

export const getFederationCredentialsRoleNameAccountIdXAmzSsoBearerToken = os
  .route({
    method: 'GET',
    path: '/federation/credentials#role_name&account_id&x-amz-sso_bearer_token',
    description:
      'Returns the STS short-term credentials for a given role name that is assigned to the user.',
    successDescription: 'Success',
  })
  .input(z.object({ role_name: z.string(), account_id: z.string() }))
  .output(GetRoleCredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
