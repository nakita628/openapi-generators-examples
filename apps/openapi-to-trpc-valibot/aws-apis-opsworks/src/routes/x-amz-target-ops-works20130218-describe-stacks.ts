import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeStacksRequestSchema, DescribeStacksResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeStacksRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeStacks: t.procedure
    .input(DescribeStacksRequestSchema)
    .output(DescribeStacksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
