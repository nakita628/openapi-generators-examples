import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeNFSFileSharesInputSchema, DescribeNFSFileSharesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeNFSFileSharesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeNFSFileShares: t.procedure
    .input(DescribeNFSFileSharesInputSchema)
    .output(DescribeNFSFileSharesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
