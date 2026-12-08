import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnOidcRouter = t.router({
  postAuthnOidcServiceIdAccountAuthenticate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String.check(Schema.isPattern(/^[^ :]+$/)),
          account: AccountNameSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
