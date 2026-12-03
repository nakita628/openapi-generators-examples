import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeModelCardRequestSchema, DescribeModelCardResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeModelCardRouter = t.router({
  postXAmzTargetSageMakerDescribeModelCard: t.procedure
    .input(DescribeModelCardRequestSchema)
    .output(DescribeModelCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
