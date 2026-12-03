import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GatewayARNSchema, ListVolumesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListVolumesRouter = t.router({
  postXAmzTargetStorageGateway20130630ListVolumes: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        GatewayARN: GatewayARNSchema.exactOptional(),
      }),
    )
    .output(ListVolumesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
