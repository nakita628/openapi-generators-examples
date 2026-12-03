import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTaskRequestSchema, DescribeTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeTaskRouter = t.router({
  postXAmzTargetFmrsServiceDescribeTask: t.procedure
    .input(DescribeTaskRequestSchema)
    .output(DescribeTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
