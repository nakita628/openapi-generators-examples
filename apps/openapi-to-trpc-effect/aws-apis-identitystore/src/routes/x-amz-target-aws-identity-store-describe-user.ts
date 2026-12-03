import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeUserRequestSchema, DescribeUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreDescribeUserRouter = t.router({
  postXAmzTargetAWSIdentityStoreDescribeUser: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeUserRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
