import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeRdsDbInstancesRequestSchema,
  DescribeRdsDbInstancesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeRdsDbInstancesRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeRdsDbInstances: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRdsDbInstancesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRdsDbInstancesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
