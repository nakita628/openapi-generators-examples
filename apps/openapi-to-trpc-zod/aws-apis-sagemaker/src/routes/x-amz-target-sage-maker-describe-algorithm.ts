import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAlgorithmInputSchema, DescribeAlgorithmOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeAlgorithmRouter = t.router({
  postXAmzTargetSageMakerDescribeAlgorithm: t.procedure
    .input(DescribeAlgorithmInputSchema)
    .output(DescribeAlgorithmOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
