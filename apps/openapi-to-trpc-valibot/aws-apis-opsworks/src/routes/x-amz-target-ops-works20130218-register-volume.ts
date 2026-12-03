import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterVolumeRequestSchema, RegisterVolumeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218RegisterVolumeRouter = t.router({
  postXAmzTargetOpsWorks20130218RegisterVolume: t.procedure
    .input(RegisterVolumeRequestSchema)
    .output(RegisterVolumeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
