import { initTRPC, TRPCError } from '@trpc/server'
import { DescribePermissionsRequestSchema, DescribePermissionsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribePermissionsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribePermissions: t.procedure
    .input(DescribePermissionsRequestSchema)
    .output(DescribePermissionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
