import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteConfigurationRecorderRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteConfigurationRecorderRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteConfigurationRecorder: t.procedure
    .input(DeleteConfigurationRecorderRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
