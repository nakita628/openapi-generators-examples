import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserPaymentServiceProviderReadSchema } from '../components'

const t = initTRPC.create()

export const userPaymentServiceProviderRouter = t.router({
  getUserPaymentServiceProviderItemId: t.procedure
    .input(z.object({ itemId: z.int() }))
    .output(UserPaymentServiceProviderReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
