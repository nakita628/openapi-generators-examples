import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeUserRequestSchema, DescribeUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDescribeUserRouter = t.router({
  postXAmzTargetWorkMailServiceDescribeUser: t.procedure
    .input(DescribeUserRequestSchema)
    .output(DescribeUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
