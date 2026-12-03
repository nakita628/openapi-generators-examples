import { initTRPC, TRPCError } from '@trpc/server'
import { StopTrainingJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopTrainingJobRouter = t.router({
  postXAmzTargetSageMakerStopTrainingJob: t.procedure
    .input(StopTrainingJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
