import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnOidcRouter = t.router({
  postAuthnOidcServiceIdAccountAuthenticate: t.procedure
    .input(
      v.object({ service_id: v.pipe(v.string(), v.regex(/^[^ :]+$/)), account: AccountNameSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
