import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateBucketAccessKeyRequestSchema,
  CreateBucketAccessKeyResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateBucketAccessKeyRouter = t.router({
  postXAmzTargetLightsail20161128CreateBucketAccessKey: t.procedure
    .input(CreateBucketAccessKeyRequestSchema)
    .output(CreateBucketAccessKeyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
