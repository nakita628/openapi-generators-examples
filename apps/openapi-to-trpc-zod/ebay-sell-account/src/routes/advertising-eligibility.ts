import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SellerEligibilityMultiProgramResponseSchema } from '../components'

const t = initTRPC.create()

export const advertisingEligibilityRouter = t.router({
  getAdvertisingEligibility: t.procedure
    .input(z.object({ program_types: z.string().exactOptional() }))
    .output(SellerEligibilityMultiProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
