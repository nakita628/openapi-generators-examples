import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClaimGameServerInputSchema, ClaimGameServerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftClaimGameServerRouter = t.router({
  postXAmzTargetGameLiftClaimGameServer: t.procedure
    .input(Schema.toStandardSchemaV1(ClaimGameServerInputSchema))
    .output(Schema.toStandardSchemaV1(ClaimGameServerOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
