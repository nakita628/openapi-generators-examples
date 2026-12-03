import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeKeyRequestSchema, DescribeKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDescribeKeyRouter = t.router({
  postXAmzTargetTrentServiceDescribeKey: t.procedure
    .input(DescribeKeyRequestSchema)
    .output(DescribeKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
