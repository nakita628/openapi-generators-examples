import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssumeDecoratedRoleWithSAMLResponseSchema } from '../components'

const t = initTRPC.create()

export const AssumeDecoratedRoleWithSAMLRouter = t.router({
  postAssumeDecoratedRoleWithSAML: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SAMLAssertion: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 4, {
              expected: 'a string of at least 4 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100000, {
              expected: 'a string of at most 100000 characters',
            }),
          ).annotate({
            description:
              'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
          }),
          RoleArn: Schema.String.check(Schema.isPattern(/arn:aws:iam::[0-9]*:role\/.*/)).annotate({
            description:
              'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
          }),
          PrincipalArn: Schema.String.check(
            Schema.isPattern(/arn:aws:iam::[0-9]*:saml-provider\/.*/),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
          }),
          DurationSeconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(900),
              Schema.isLessThanOrEqualTo(43200),
            ).annotate({
              description:
                'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssumeDecoratedRoleWithSAMLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
