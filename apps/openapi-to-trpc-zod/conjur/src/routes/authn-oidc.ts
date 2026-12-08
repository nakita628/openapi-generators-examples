import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnOidcRouter = t.router({
  postAuthnOidcServiceIdAccountAuthenticate: t.procedure
    .input(z.object({ service_id: z.string().regex(/^[^ :]+$/), account: AccountNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
