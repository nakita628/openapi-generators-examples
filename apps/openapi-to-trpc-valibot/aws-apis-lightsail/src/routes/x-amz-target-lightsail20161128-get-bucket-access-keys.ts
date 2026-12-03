import { initTRPC, TRPCError } from '@trpc/server'
import { GetBucketAccessKeysRequestSchema, GetBucketAccessKeysResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetBucketAccessKeysRouter = t.router({
  postXAmzTargetLightsail20161128GetBucketAccessKeys: t.procedure
    .input(GetBucketAccessKeysRequestSchema)
    .output(GetBucketAccessKeysResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
