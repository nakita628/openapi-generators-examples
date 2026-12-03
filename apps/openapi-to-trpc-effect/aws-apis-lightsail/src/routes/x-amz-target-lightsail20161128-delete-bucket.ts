import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBucketRequestSchema, DeleteBucketResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteBucketRouter = t.router({
  postXAmzTargetLightsail20161128DeleteBucket: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBucketRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteBucketResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
