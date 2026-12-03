import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLocationNfsRequestSchema, DescribeLocationNfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationNfsRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationNfs: t.procedure
    .input(DescribeLocationNfsRequestSchema)
    .output(DescribeLocationNfsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
