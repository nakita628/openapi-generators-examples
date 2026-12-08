import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnK8sRouter = t.router({
  postAuthnK8sServiceIdInjectClientCert: t.procedure
    .input(z.object({ service_id: z.string().regex(/^[^ :]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnK8sServiceIdAccountLoginAuthenticate: t.procedure
    .input(
      z.object({
        service_id: z.string().regex(/^[^ :]+$/),
        account: AccountNameSchema,
        login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
