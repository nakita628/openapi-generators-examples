import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateBucketRequestSchema, UpdateBucketResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateBucketRouter = t.router({
  postXAmzTargetLightsail20161128UpdateBucket: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateBucketRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateBucketResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
