import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeProtectionGroupRequestSchema,
  DescribeProtectionGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeProtectionGroupRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeProtectionGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProtectionGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeProtectionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
