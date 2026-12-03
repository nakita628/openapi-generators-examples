import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeRaidArraysRequestSchema, DescribeRaidArraysResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeRaidArraysRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeRaidArrays: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRaidArraysRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRaidArraysResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
