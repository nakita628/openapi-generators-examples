import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  GetRoleCredentialsResponseSchema,
  ListAccountRolesResponseSchema,
  ListAccountsResponseSchema,
} from './components'

export const contract = {
  getFederationCredentialsRoleNameAccountIdXAmzSsoBearerToken: oc
    .route({
      method: 'GET',
      path: '/federation/credentials#role_name&account_id&x-amz-sso_bearer_token',
      description:
        'Returns the STS short-term credentials for a given role name that is assigned to the user.',
      successDescription: 'Success',
    })
    .input(type({ role_name: type('string'), account_id: type('string') }))
    .output(GetRoleCredentialsResponseSchema),
  getAssignmentRolesXAmzSsoBearerTokenAccountId: oc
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
    .output(ListAccountRolesResponseSchema),
  getAssignmentAccountsXAmzSsoBearerToken: oc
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
    .output(ListAccountsResponseSchema),
  postLogoutXAmzSsoBearerToken: oc.route({
    method: 'POST',
    path: '/logout#x-amz-sso_bearer_token',
    description:
      '<p>Removes the locally stored SSO tokens from the client-side cache and sends an API call to the IAM Identity Center service to invalidate the corresponding server-side IAM Identity Center sign in session.</p> <note> <p>If a user uses IAM Identity Center to access the AWS CLI, the user’s IAM Identity Center sign in session is used to obtain an IAM session, as specified in the corresponding IAM Identity Center permission set. More specifically, IAM Identity Center assumes an IAM role in the target account on behalf of the user, and the corresponding temporary AWS credentials are returned to the client.</p> <p>After user logout, any existing IAM role sessions that were created by using IAM Identity Center permission sets continue based on the duration configured in the permission set. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/authconcept.html">User authentications</a> in the <i>IAM Identity Center User Guide</i>.</p> </note>',
    successDescription: 'Success',
  }),
}
