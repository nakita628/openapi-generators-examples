import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeStepInputSchema, DescribeStepOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeStepRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeStep: t.procedure
    .input(DescribeStepInputSchema)
    .output(DescribeStepOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
