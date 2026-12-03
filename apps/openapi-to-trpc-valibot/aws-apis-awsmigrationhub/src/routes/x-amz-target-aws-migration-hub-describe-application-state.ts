import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeApplicationStateRequestSchema,
  DescribeApplicationStateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubDescribeApplicationStateRouter = t.router({
  postXAmzTargetAWSMigrationHubDescribeApplicationState: t.procedure
    .input(DescribeApplicationStateRequestSchema)
    .output(DescribeApplicationStateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
