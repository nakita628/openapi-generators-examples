import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SellerEligibilityMultiProgramResponseSchema } from '../components'

const t = initTRPC.create()

export const advertisingEligibilityRouter = t.router({
  getAdvertisingEligibility: t.procedure
    .input(v.partial(v.object({ program_types: v.string() })))
    .output(SellerEligibilityMultiProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
