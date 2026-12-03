import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTagsRequestSchema, DescribeTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeTagsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeTags: t.procedure
    .input(DescribeTagsRequestSchema)
    .output(DescribeTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
