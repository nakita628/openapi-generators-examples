import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MerchantStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const merchantRouter = t.router({
  getMerchantMerchantIdStatus: t.procedure
    .input(z.object({ merchant_id: z.string().regex(/^\d+$/) }))
    .output(MerchantStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
