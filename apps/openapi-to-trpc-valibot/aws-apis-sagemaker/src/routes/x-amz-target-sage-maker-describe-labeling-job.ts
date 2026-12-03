import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLabelingJobRequestSchema, DescribeLabelingJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeLabelingJobRouter = t.router({
  postXAmzTargetSageMakerDescribeLabelingJob: t.procedure
    .input(DescribeLabelingJobRequestSchema)
    .output(DescribeLabelingJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
