import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnK8sRouter = t.router({
  postAuthnK8sServiceIdInjectClientCert: t.procedure
    .input(v.object({ service_id: v.pipe(v.string(), v.regex(/^[^ :]+$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnK8sServiceIdAccountLoginAuthenticate: t.procedure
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
