import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeRaidArraysRequestSchema, DescribeRaidArraysResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeRaidArraysRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeRaidArrays: t.procedure
    .input(DescribeRaidArraysRequestSchema)
    .output(DescribeRaidArraysResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
