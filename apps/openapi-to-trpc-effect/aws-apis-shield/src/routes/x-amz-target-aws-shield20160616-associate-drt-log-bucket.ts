import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateDRTLogBucketRequestSchema,
  AssociateDRTLogBucketResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616AssociateDRTLogBucketRouter = t.router({
  postXAmzTargetAWSShield20160616AssociateDRTLogBucket: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateDRTLogBucketRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateDRTLogBucketResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
