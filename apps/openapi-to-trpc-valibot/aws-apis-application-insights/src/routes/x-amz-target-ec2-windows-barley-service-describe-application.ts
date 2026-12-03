import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeApplicationRequestSchema, DescribeApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeApplicationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeApplication: t.procedure
    .input(DescribeApplicationRequestSchema)
    .output(DescribeApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
