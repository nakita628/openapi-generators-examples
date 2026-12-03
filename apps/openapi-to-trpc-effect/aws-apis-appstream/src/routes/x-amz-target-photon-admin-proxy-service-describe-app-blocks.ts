import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAppBlocksRequestSchema, DescribeAppBlocksResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeAppBlocksRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeAppBlocks: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAppBlocksRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAppBlocksResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
