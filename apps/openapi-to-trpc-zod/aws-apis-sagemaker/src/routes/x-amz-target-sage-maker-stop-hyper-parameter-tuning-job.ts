import { initTRPC, TRPCError } from '@trpc/server'
import { StopHyperParameterTuningJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopHyperParameterTuningJobRouter = t.router({
  postXAmzTargetSageMakerStopHyperParameterTuningJob: t.procedure
    .input(StopHyperParameterTuningJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
