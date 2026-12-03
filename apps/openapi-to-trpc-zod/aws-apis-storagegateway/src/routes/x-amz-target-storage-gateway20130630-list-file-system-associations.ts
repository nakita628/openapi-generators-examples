import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GatewayARNSchema, ListFileSystemAssociationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListFileSystemAssociationsRouter = t.router({
  postXAmzTargetStorageGateway20130630ListFileSystemAssociations: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        GatewayARN: GatewayARNSchema.exactOptional(),
      }),
    )
    .output(ListFileSystemAssociationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
