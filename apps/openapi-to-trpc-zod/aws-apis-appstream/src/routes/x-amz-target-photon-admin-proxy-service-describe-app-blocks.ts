import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAppBlocksRequestSchema, DescribeAppBlocksResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeAppBlocksRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeAppBlocks: t.procedure
    .input(DescribeAppBlocksRequestSchema)
    .output(DescribeAppBlocksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
