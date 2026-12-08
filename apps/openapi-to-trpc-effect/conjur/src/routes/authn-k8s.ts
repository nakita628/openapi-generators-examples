import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnK8sRouter = t.router({
  postAuthnK8sServiceIdInjectClientCert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String.check(Schema.isPattern(/^[^ :]+$/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnK8sServiceIdAccountLoginAuthenticate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String.check(Schema.isPattern(/^[^ :]+$/)),
          account: AccountNameSchema,
          login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
