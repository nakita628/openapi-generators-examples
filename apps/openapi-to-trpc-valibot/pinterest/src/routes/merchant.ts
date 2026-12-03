import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MerchantStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const merchantRouter = t.router({
  getMerchantMerchantIdStatus: t.procedure
    .input(v.object({ merchant_id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(MerchantStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
