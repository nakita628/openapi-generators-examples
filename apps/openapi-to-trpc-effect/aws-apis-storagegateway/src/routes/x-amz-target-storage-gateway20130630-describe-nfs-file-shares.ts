import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeNFSFileSharesInputSchema, DescribeNFSFileSharesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeNFSFileSharesRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeNFSFileShares: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeNFSFileSharesInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeNFSFileSharesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
