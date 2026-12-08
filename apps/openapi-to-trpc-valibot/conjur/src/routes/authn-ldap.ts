import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnLdapRouter = t.router({
  getAuthnLdapServiceIdAccountLogin: t.procedure
    .input(
      v.object({ service_id: v.pipe(v.string(), v.regex(/^[^ :]+$/)), account: AccountNameSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnLdapServiceIdAccountLoginAuthenticate: t.procedure
    .input(
      v.object({
        service_id: v.pipe(v.string(), v.regex(/^[^ :]+$/)),
        account: AccountNameSchema,
        login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
