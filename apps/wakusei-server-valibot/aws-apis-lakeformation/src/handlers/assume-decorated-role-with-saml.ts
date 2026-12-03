import { os } from '@orpc/server'
import * as v from 'valibot'
import { AssumeDecoratedRoleWithSAMLResponseSchema } from '../components'

export const postAssumeDecoratedRoleWithSAML = os
  .route({
    method: 'POST',
    path: '/AssumeDecoratedRoleWithSAML',
    description:
      '<p>Allows a caller to assume an IAM role decorated as the SAML user specified in the SAML assertion included in the request. This decoration allows Lake Formation to enforce access policies against the SAML users and groups. This API operation requires SAML federation setup in the caller’s account as it can only be called with valid SAML assertions. Lake Formation does not scope down the permission of the assumed role. All permissions attached to the role via the SAML federation setup will be included in the role session. </p> <p> This decorated role is expected to access data in Amazon S3 by getting temporary access from Lake Formation which is authorized via the virtual API <code>GetDataAccess</code>. Therefore, all SAML roles that can be assumed via <code>AssumeDecoratedRoleWithSAML</code> must at a minimum include <code>lakeformation:GetDataAccess</code> in their role policies. A typical IAM policy attached to such a role would look as follows: </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SAMLAssertion: v.pipe(
        v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(100000)),
        v.description(
          'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
        ),
      ),
      RoleArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
        v.description(
          'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
        ),
      ),
      PrincipalArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:saml-provider\/.*/)),
        v.description(
          'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
        ),
      ),
      DurationSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
          v.description(
            'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
          ),
        ),
      ),
    }),
  )
  .output(AssumeDecoratedRoleWithSAMLResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
