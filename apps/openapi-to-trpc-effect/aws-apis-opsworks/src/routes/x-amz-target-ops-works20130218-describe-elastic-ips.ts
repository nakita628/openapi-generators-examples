import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeElasticIpsRequestSchema, DescribeElasticIpsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeElasticIpsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeElasticIps: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeElasticIpsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeElasticIpsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
