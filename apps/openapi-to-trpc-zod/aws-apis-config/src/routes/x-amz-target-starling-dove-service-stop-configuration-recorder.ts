import { initTRPC, TRPCError } from '@trpc/server'
import { StopConfigurationRecorderRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceStopConfigurationRecorderRouter = t.router({
  postXAmzTargetStarlingDoveServiceStopConfigurationRecorder: t.procedure
    .input(StopConfigurationRecorderRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
