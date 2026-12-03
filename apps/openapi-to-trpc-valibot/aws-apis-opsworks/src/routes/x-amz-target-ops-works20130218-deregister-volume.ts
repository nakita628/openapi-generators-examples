import { initTRPC, TRPCError } from '@trpc/server'
import { DeregisterVolumeRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeregisterVolumeRouter = t.router({
  postXAmzTargetOpsWorks20130218DeregisterVolume: t.procedure
    .input(DeregisterVolumeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
