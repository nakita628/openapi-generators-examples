import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTableRequestSchema, DescribeTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DescribeTableRouter = t.router({
  postXAmzTargetTimestream20181101DescribeTable: t.procedure
    .input(DescribeTableRequestSchema)
    .output(DescribeTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
