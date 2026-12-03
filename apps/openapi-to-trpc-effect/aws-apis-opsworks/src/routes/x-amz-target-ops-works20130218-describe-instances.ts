import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeInstancesRequestSchema, DescribeInstancesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeInstancesRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeInstances: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeInstancesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeInstancesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
