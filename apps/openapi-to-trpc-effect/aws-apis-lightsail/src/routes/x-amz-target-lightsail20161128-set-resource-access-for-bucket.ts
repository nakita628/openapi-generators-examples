import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SetResourceAccessForBucketRequestSchema,
  SetResourceAccessForBucketResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128SetResourceAccessForBucketRouter = t.router({
  postXAmzTargetLightsail20161128SetResourceAccessForBucket: t.procedure
    .input(Schema.toStandardSchemaV1(SetResourceAccessForBucketRequestSchema))
    .output(Schema.toStandardSchemaV1(SetResourceAccessForBucketResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
