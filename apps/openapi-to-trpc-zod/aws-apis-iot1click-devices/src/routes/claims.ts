import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClaimDevicesByClaimCodeResponseSchema } from '../components'

const t = initTRPC.create()

export const claimsRouter = t.router({
  putClaimsClaimCode: t.procedure
    .input(z.object({ claimCode: z.string() }))
    .output(ClaimDevicesByClaimCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
