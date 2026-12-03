import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeProtectionRequestSchema, DescribeProtectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeProtectionRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeProtection: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProtectionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeProtectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
