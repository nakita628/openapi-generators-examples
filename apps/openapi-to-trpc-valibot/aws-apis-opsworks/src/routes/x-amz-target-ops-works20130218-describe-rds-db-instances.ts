import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeRdsDbInstancesRequestSchema,
  DescribeRdsDbInstancesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeRdsDbInstancesRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeRdsDbInstances: t.procedure
    .input(DescribeRdsDbInstancesRequestSchema)
    .output(DescribeRdsDbInstancesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
