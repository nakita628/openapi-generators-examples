import { initTRPC, TRPCError } from '@trpc/server'
import { GetBucketsRequestSchema, GetBucketsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetBucketsRouter = t.router({
  postXAmzTargetLightsail20161128GetBuckets: t.procedure
    .input(GetBucketsRequestSchema)
    .output(GetBucketsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
