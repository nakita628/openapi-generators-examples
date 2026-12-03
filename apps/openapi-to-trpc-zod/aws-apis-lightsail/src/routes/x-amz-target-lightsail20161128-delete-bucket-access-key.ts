import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteBucketAccessKeyRequestSchema,
  DeleteBucketAccessKeyResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteBucketAccessKeyRouter = t.router({
  postXAmzTargetLightsail20161128DeleteBucketAccessKey: t.procedure
    .input(DeleteBucketAccessKeyRequestSchema)
    .output(DeleteBucketAccessKeyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
