import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserPaymentServiceProviderReadSchema } from '../components'

const t = initTRPC.create()

export const userPaymentServiceProviderRouter = t.router({
  getUserPaymentServiceProviderItemId: t.procedure
    .input(v.object({ itemId: v.pipe(v.number(), v.integer()) }))
    .output(UserPaymentServiceProviderReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
