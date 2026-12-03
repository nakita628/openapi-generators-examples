import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartDeviceAuthorizationResponseSchema } from '../components'

const t = initTRPC.create()

export const deviceAuthorizationRouter = t.router({
  postDeviceAuthorization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.String.annotate({
            description:
              'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
          }),
          clientSecret: Schema.String.annotate({
            description:
              'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
          }),
          startUrl: Schema.String.annotate({
            description:
              'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartDeviceAuthorizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
