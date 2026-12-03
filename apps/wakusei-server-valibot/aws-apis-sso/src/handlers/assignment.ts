import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAccountRolesResponseSchema, ListAccountsResponseSchema } from '../components'

export const getAssignmentRolesXAmzSsoBearerTokenAccountId = os
  .route({
    method: 'GET',
    path: '/assignment/roles#x-amz-sso_bearer_token&account_id',
    description: 'Lists all roles that are assigned to the user for a given AWS account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      next_token: v.optional(v.string()),
      max_result: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      account_id: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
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
    v.object({
      next_token: v.optional(v.string()),
      max_result: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(ListAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
