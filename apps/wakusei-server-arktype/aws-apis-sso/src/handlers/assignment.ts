import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAccountRolesResponseSchema, ListAccountsResponseSchema } from '../components'

export const getAssignmentRolesXAmzSsoBearerTokenAccountId = os
  .route({
    method: 'GET',
    path: '/assignment/roles#x-amz-sso_bearer_token&account_id',
    description: 'Lists all roles that are assigned to the user for a given AWS account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'next_token?': type('string'),
      'max_result?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      account_id: type('string'),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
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
    type({
      'next_token?': type('string'),
      'max_result?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'maxResults?': type('string'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
