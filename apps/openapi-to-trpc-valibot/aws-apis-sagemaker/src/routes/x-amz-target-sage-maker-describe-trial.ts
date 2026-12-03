import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTrialRequestSchema, DescribeTrialResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeTrialRouter = t.router({
  postXAmzTargetSageMakerDescribeTrial: t.procedure
    .input(DescribeTrialRequestSchema)
    .output(DescribeTrialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
