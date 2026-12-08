import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const authnGcpRouter = t.router({
  postAuthnGcpAccountAuthenticate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthnGcpAccountStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.annotate({
            description: "The status of the endpoint, 'error' if there was an error",
            jsonSchemaExamples: ['error'],
          }),
          error: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The error message if there was an error',
              jsonSchemaExamples: [
                "#<Errors::Authentication::AuthenticatorNotFound: CONJ00001E Authenticator 'authn-oidc' is not implemented in Conjur>",
              ],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
