import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateBucketBundleRequestSchema, UpdateBucketBundleResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateBucketBundleRouter = t.router({
  postXAmzTargetLightsail20161128UpdateBucketBundle: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateBucketBundleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateBucketBundleResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
