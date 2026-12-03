import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeTapeRecoveryPointsOutputSchema, GatewayARNSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeTapeRecoveryPoints: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        Marker: v.optional(v.string()),
        GatewayARN: GatewayARNSchema,
      }),
    )
    .output(DescribeTapeRecoveryPointsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
