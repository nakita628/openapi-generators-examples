import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAccessRequestSchema, DescribeAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeAccessRouter = t.router({
  postXAmzTargetTransferServiceDescribeAccess: t.procedure
    .input(DescribeAccessRequestSchema)
    .output(DescribeAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
