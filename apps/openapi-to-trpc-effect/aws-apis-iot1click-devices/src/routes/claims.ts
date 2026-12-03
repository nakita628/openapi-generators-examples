import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClaimDevicesByClaimCodeResponseSchema } from '../components'

const t = initTRPC.create()

export const claimsRouter = t.router({
  putClaimsClaimCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ claimCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClaimDevicesByClaimCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
