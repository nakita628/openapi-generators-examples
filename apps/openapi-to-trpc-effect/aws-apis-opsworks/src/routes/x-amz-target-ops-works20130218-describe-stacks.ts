import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeStacksRequestSchema, DescribeStacksResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeStacksRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeStacks: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStacksRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeStacksResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
