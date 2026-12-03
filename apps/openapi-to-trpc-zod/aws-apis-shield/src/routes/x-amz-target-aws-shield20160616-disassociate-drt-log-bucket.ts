import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateDRTLogBucketRequestSchema,
  DisassociateDRTLogBucketResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DisassociateDRTLogBucketRouter = t.router({
  postXAmzTargetAWSShield20160616DisassociateDRTLogBucket: t.procedure
    .input(DisassociateDRTLogBucketRequestSchema)
    .output(DisassociateDRTLogBucketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
