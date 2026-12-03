import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionSetDefaultPolicyVersion = os
  .route({
    method: 'GET',
    path: '/#Action=SetDefaultPolicyVersion',
    description:
      '<p>Sets the specified version of the specified policy as the policy\'s default (operative) version.</p> <p>This operation affects all users, groups, and roles that the policy is attached to. To list the users, groups, and roles that the policy is attached to, use <a>ListEntitiesForPolicy</a>.</p> <p>For information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      PolicyArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
        ),
      VersionId: type('string').and(/v[1-9][0-9]*(\.[A-Za-z0-9-]*)?/),
      Action: type("'SetDefaultPolicyVersion'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetDefaultPolicyVersion = os
  .route({
    method: 'POST',
    path: '/#Action=SetDefaultPolicyVersion',
    description:
      '<p>Sets the specified version of the specified policy as the policy\'s default (operative) version.</p> <p>This operation affects all users, groups, and roles that the policy is attached to. To list the users, groups, and roles that the policy is attached to, use <a>ListEntitiesForPolicy</a>.</p> <p>For information about managed policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-vs-inline.html">Managed policies and inline policies</a> in the <i>IAM User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'SetDefaultPolicyVersion'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
