import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeIndexRequestSchema, DescribeIndexResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeIndexRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeIndex: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeIndexRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeIndexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
