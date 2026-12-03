import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeTapeRecoveryPointsOutputSchema, GatewayARNSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeTapeRecoveryPoints: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        GatewayARN: GatewayARNSchema,
      }),
    )
    .output(DescribeTapeRecoveryPointsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
