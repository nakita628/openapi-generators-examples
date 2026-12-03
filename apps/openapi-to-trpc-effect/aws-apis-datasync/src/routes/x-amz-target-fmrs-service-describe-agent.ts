import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAgentRequestSchema, DescribeAgentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeAgentRouter = t.router({
  postXAmzTargetFmrsServiceDescribeAgent: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAgentRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAgentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
