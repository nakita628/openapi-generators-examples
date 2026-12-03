import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateDRTLogBucketRequestSchema,
  DisassociateDRTLogBucketResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DisassociateDRTLogBucketRouter = t.router({
  postXAmzTargetAWSShield20160616DisassociateDRTLogBucket: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateDRTLogBucketRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateDRTLogBucketResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
