import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssumeDecoratedRoleWithSAMLResponseSchema } from '../components'

const t = initTRPC.create()

export const AssumeDecoratedRoleWithSAMLRouter = t.router({
  postAssumeDecoratedRoleWithSAML: t.procedure
    .input(
      z.object({
        SAMLAssertion: z
          .string()
          .min(4)
          .max(100000)
          .meta({
            description:
              'A SAML assertion consisting of an assertion statement for the user who needs temporary credentials. This must match the SAML assertion that was issued to IAM. This must be Base64 encoded.',
          }),
        RoleArn: z
          .string()
          .regex(/arn:aws:iam::[0-9]*:role\/.*/)
          .meta({
            description:
              'The role that represents an IAM principal whose scope down policy allows it to call credential vending APIs such as <code>GetTemporaryTableCredentials</code>. The caller must also have iam:PassRole permission on this role. ',
          }),
        PrincipalArn: z
          .string()
          .regex(/arn:aws:iam::[0-9]*:saml-provider\/.*/)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP.',
          }),
        DurationSeconds: z
          .int()
          .min(900)
          .max(43200)
          .meta({
            description:
              'The time period, between 900 and 43,200 seconds, for the timeout of the temporary credentials.',
          })
          .exactOptional(),
      }),
    )
    .output(AssumeDecoratedRoleWithSAMLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
