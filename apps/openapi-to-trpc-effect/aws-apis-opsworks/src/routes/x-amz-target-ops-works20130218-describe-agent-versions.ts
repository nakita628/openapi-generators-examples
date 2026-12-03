import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAgentVersionsRequestSchema,
  DescribeAgentVersionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeAgentVersionsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeAgentVersions: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAgentVersionsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAgentVersionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
