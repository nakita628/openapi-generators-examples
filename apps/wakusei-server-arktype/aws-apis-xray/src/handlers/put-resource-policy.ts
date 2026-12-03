import { os } from '@orpc/server'
import { type } from 'arktype'
import { PutResourcePolicyResultSchema } from '../components'

export const postPutResourcePolicy = os
  .route({
    method: 'POST',
    path: '/PutResourcePolicy',
    description:
      ' Sets the resource policy to grant one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy will be associated with a specific Amazon Web Services account. Each Amazon Web Services account can have a maximum of 5 resource policies, and each policy name must be unique within that account. The maximum size of each resource policy is 5KB. ',
    successDescription: 'Success',
  })
  .input(
    type({
      PolicyName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'The name of the resource policy. Must be unique within a specific Amazon Web Services account.',
        ),
      PolicyDocument: type('string').describe(
        'The resource policy document, which can be up to 5kb in size.',
      ),
      'PolicyRevisionId?': type('string').describe(
        '<p>Specifies a specific policy revision, to ensure an atomic create operation. By default the resource policy is created if it does not exist, or updated with an incremented revision id. The revision id is unique to each policy in the account.</p> <p>If the policy revision id does not match the latest revision id, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception. You can also provide a <code>PolicyRevisionId</code> of 0. In this case, the operation will fail with an <code>InvalidPolicyRevisionIdException</code> exception if a resource policy with the same name already exists. </p>',
      ),
      'BypassPolicyLockoutCheck?': type('boolean').describe(
        '<p>A flag to indicate whether to bypass the resource policy lockout safety check.</p> <important> <p>Setting this value to true increases the risk that the policy becomes unmanageable. Do not set this value to true indiscriminately.</p> </important> <p>Use this parameter only when you include a policy in the request and you intend to prevent the principal that is making the request from making a subsequent <code>PutResourcePolicy</code> request.</p> <p>The default value is false.</p>',
      ),
    }),
  )
  .output(PutResourcePolicyResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
