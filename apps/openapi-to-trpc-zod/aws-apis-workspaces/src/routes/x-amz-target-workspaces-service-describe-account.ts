import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAccountRequestSchema, DescribeAccountResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeAccountRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeAccount: t.procedure
    .input(DescribeAccountRequestSchema)
    .output(DescribeAccountResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
