import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeGroupRequestSchema, DescribeGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreDescribeGroupRouter = t.router({
  postXAmzTargetAWSIdentityStoreDescribeGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
