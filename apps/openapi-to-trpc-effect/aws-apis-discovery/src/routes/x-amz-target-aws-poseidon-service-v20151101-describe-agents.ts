import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAgentsRequestSchema, DescribeAgentsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeAgentsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeAgents: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAgentsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAgentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
