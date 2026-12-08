import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  patchAuthenticatorAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticator: Schema.Literals([
            'authn-iam',
            'authn-oidc',
            'authn-ldap',
            'authn-k8s',
            'authn-gcp',
            'authn-azure',
            'authn-jwt',
          ]),
          account: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticatorServiceIdAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
          service_id: Schema.String.check(Schema.isPattern(/^[^ :]+$/)),
          account: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorServiceIdAccountStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticator: Schema.String,
          service_id: Schema.String.check(Schema.isPattern(/^[^ :]+$/)),
          account: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
