import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeActionRequestSchema, DescribeActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeActionRouter = t.router({
  postXAmzTargetSageMakerDescribeAction: t.procedure
    .input(DescribeActionRequestSchema)
    .output(DescribeActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
