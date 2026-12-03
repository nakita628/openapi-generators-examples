import { initTRPC, TRPCError } from '@trpc/server'
import { GetTagsRequestSchema, GetTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetTagsRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetTags: t.procedure
    .input(GetTagsRequestSchema)
    .output(GetTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
