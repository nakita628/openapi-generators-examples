import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeComponentRequestSchema, DescribeComponentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeComponentRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeComponent: t.procedure
    .input(DescribeComponentRequestSchema)
    .output(DescribeComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
