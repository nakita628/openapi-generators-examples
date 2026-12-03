import { initTRPC, TRPCError } from '@trpc/server'
import {
  SetResourceAccessForBucketRequestSchema,
  SetResourceAccessForBucketResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128SetResourceAccessForBucketRouter = t.router({
  postXAmzTargetLightsail20161128SetResourceAccessForBucket: t.procedure
    .input(SetResourceAccessForBucketRequestSchema)
    .output(SetResourceAccessForBucketResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
