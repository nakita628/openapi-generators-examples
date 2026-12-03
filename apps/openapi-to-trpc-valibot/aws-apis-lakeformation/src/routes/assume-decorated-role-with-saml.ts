import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssumeDecoratedRoleWithSAMLResponseSchema } from '../components'

const t = initTRPC.create()

export const AssumeDecoratedRoleWithSAMLRouter = t.router({
  postAssumeDecoratedRoleWithSAML: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
