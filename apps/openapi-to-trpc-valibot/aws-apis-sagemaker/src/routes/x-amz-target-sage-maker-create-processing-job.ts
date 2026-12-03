import { initTRPC, TRPCError } from '@trpc/server'
import { CreateProcessingJobRequestSchema, CreateProcessingJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateProcessingJobRouter = t.router({
  postXAmzTargetSageMakerCreateProcessingJob: t.procedure
    .input(CreateProcessingJobRequestSchema)
    .output(CreateProcessingJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
