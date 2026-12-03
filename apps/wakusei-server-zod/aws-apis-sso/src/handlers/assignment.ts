import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAccountRolesResponseSchema, ListAccountsResponseSchema } from '../components'

export const getAssignmentRolesXAmzSsoBearerTokenAccountId = os
  .route({
    method: 'GET',
    path: '/assignment/roles#x-amz-sso_bearer_token&account_id',
    description: 'Lists all roles that are assigned to the user for a given AWS account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      next_token: z.string().exactOptional(),
      max_result: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      account_id: z.string(),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListAccountRolesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssignmentAccountsXAmzSsoBearerToken = os
  .route({
    method: 'GET',
    path: '/assignment/accounts#x-amz-sso_bearer_token',
    description:
      'Lists all AWS accounts assigned to the user. These AWS accounts are assigned by the administrator of the account. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/useraccess.html#assignusers">Assign User Access</a> in the <i>IAM Identity Center User Guide</i>. This operation returns a paginated response.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      next_token: z.string().exactOptional(),
      max_result: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
