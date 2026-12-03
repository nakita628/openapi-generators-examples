import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeServerRequestSchema, DescribeServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeServerRouter = t.router({
  postXAmzTargetTransferServiceDescribeServer: t.procedure
    .input(DescribeServerRequestSchema)
    .output(DescribeServerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
