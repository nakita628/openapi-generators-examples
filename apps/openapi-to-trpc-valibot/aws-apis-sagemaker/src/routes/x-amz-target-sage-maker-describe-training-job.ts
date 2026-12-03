import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTrainingJobRequestSchema, DescribeTrainingJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeTrainingJobRouter = t.router({
  postXAmzTargetSageMakerDescribeTrainingJob: t.procedure
    .input(DescribeTrainingJobRequestSchema)
    .output(DescribeTrainingJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
