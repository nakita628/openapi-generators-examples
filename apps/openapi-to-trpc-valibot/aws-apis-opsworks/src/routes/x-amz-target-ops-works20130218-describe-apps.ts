import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAppsRequestSchema, DescribeAppsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeAppsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeApps: t.procedure
    .input(DescribeAppsRequestSchema)
    .output(DescribeAppsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
