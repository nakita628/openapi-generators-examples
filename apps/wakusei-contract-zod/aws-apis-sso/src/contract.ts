import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ role_name: z.string(), account_id: z.string() }))
    .output(GetRoleCredentialsResponseSchema),
  getAssignmentRolesXAmzSsoBearerTokenAccountId: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        account_id: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        next_token: z.string().exactOptional(),
        max_result: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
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
