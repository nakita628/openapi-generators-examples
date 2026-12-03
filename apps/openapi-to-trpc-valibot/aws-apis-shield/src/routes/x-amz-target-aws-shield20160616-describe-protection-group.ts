import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeProtectionGroupRequestSchema,
  DescribeProtectionGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeProtectionGroupRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeProtectionGroup: t.procedure
    .input(DescribeProtectionGroupRequestSchema)
    .output(DescribeProtectionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
