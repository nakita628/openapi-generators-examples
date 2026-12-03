import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTrainingJobRequestSchema, CreateTrainingJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateTrainingJobRouter = t.router({
  postXAmzTargetSageMakerCreateTrainingJob: t.procedure
    .input(CreateTrainingJobRequestSchema)
    .output(CreateTrainingJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
