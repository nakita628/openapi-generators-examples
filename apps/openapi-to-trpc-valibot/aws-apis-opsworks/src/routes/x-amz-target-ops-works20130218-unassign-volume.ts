import { initTRPC, TRPCError } from '@trpc/server'
import { UnassignVolumeRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UnassignVolumeRouter = t.router({
  postXAmzTargetOpsWorks20130218UnassignVolume: t.procedure
    .input(UnassignVolumeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
