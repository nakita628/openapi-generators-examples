import { initTRPC, TRPCError } from '@trpc/server'
import { PutConfigurationRecorderRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutConfigurationRecorderRouter = t.router({
  postXAmzTargetStarlingDoveServicePutConfigurationRecorder: t.procedure
    .input(PutConfigurationRecorderRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
