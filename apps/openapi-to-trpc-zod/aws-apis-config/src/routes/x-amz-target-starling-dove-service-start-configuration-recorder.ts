import { initTRPC, TRPCError } from '@trpc/server'
import { StartConfigurationRecorderRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceStartConfigurationRecorderRouter = t.router({
  postXAmzTargetStarlingDoveServiceStartConfigurationRecorder: t.procedure
    .input(StartConfigurationRecorderRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
