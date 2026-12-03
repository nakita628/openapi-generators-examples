import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ClaimDevicesByClaimCodeResponseSchema } from '../components'

const t = initTRPC.create()

export const claimsRouter = t.router({
  putClaimsClaimCode: t.procedure
    .input(v.object({ claimCode: v.string() }))
    .output(ClaimDevicesByClaimCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
