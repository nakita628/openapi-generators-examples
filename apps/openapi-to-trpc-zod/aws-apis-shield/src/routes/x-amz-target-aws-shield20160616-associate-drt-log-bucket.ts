import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateDRTLogBucketRequestSchema,
  AssociateDRTLogBucketResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616AssociateDRTLogBucketRouter = t.router({
  postXAmzTargetAWSShield20160616AssociateDRTLogBucket: t.procedure
    .input(AssociateDRTLogBucketRequestSchema)
    .output(AssociateDRTLogBucketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
