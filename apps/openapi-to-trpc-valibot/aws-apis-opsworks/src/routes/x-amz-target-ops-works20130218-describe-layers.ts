import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeLayersRequestSchema, DescribeLayersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeLayersRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeLayers: t.procedure
    .input(DescribeLayersRequestSchema)
    .output(DescribeLayersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
