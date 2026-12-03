import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeHostKeyRequestSchema, DescribeHostKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeHostKeyRouter = t.router({
  postXAmzTargetTransferServiceDescribeHostKey: t.procedure
    .input(DescribeHostKeyRequestSchema)
    .output(DescribeHostKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
