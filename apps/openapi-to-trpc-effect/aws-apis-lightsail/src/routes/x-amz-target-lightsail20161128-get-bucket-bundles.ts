import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBucketBundlesRequestSchema, GetBucketBundlesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetBucketBundlesRouter = t.router({
  postXAmzTargetLightsail20161128GetBucketBundles: t.procedure
    .input(Schema.toStandardSchemaV1(GetBucketBundlesRequestSchema))
    .output(Schema.toStandardSchemaV1(GetBucketBundlesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
