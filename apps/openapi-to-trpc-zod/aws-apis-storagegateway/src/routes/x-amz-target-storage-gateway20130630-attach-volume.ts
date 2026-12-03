import { initTRPC, TRPCError } from '@trpc/server'
import { AttachVolumeInputSchema, AttachVolumeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AttachVolumeRouter = t.router({
  postXAmzTargetStorageGateway20130630AttachVolume: t.procedure
    .input(AttachVolumeInputSchema)
    .output(AttachVolumeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
