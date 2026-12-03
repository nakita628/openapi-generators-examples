import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeSpaceRequestSchema, DescribeSpaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeSpaceRouter = t.router({
  postXAmzTargetSageMakerDescribeSpace: t.procedure
    .input(DescribeSpaceRequestSchema)
    .output(DescribeSpaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
