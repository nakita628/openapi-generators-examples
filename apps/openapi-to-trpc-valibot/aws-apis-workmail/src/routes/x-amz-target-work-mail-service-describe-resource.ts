import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeResourceRequestSchema, DescribeResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDescribeResourceRouter = t.router({
  postXAmzTargetWorkMailServiceDescribeResource: t.procedure
    .input(DescribeResourceRequestSchema)
    .output(DescribeResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
