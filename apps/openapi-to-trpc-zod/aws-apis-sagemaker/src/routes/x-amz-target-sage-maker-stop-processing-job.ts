import { initTRPC, TRPCError } from '@trpc/server'
import { StopProcessingJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopProcessingJobRouter = t.router({
  postXAmzTargetSageMakerStopProcessingJob: t.procedure
    .input(StopProcessingJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
