import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeModelInputSchema, DescribeModelOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelRouter = t.router({
  postXAmzTargetSageMakerDescribeModel: t.procedure
    .input(DescribeModelInputSchema)
    .output(DescribeModelOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
