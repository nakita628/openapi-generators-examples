import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBucketAccessKeysRequestSchema, GetBucketAccessKeysResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetBucketAccessKeysRouter = t.router({
  postXAmzTargetLightsail20161128GetBucketAccessKeys: t.procedure
    .input(Schema.toStandardSchemaV1(GetBucketAccessKeysRequestSchema))
    .output(Schema.toStandardSchemaV1(GetBucketAccessKeysResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
