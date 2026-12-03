import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeHandshakeRequestSchema, DescribeHandshakeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DescribeHandshakeRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DescribeHandshake: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeHandshakeRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeHandshakeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
