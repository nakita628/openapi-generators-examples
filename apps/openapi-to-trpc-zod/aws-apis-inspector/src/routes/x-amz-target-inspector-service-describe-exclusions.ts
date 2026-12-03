import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeExclusionsRequestSchema, DescribeExclusionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeExclusionsRouter = t.router({
  postXAmzTargetInspectorServiceDescribeExclusions: t.procedure
    .input(DescribeExclusionsRequestSchema)
    .output(DescribeExclusionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
