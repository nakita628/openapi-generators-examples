import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTrainingJobRequestSchema, UpdateTrainingJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateTrainingJobRouter = t.router({
  postXAmzTargetSageMakerUpdateTrainingJob: t.procedure
    .input(UpdateTrainingJobRequestSchema)
    .output(UpdateTrainingJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
