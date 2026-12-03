import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLabelingJobRequestSchema, CreateLabelingJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateLabelingJobRouter = t.router({
  postXAmzTargetSageMakerCreateLabelingJob: t.procedure
    .input(CreateLabelingJobRequestSchema)
    .output(CreateLabelingJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
