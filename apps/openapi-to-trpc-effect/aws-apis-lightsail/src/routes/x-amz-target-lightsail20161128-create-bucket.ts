import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateBucketRequestSchema, CreateBucketResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateBucketRouter = t.router({
  postXAmzTargetLightsail20161128CreateBucket: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBucketRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBucketResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
