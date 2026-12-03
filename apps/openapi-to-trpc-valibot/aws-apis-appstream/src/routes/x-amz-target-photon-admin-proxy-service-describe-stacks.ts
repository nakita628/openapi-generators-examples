import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeStacksRequestSchema, DescribeStacksResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeStacksRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeStacks: t.procedure
    .input(DescribeStacksRequestSchema)
    .output(DescribeStacksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
