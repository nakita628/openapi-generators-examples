import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeVolumesRequestSchema, DescribeVolumesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeVolumesRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeVolumes: t.procedure
    .input(DescribeVolumesRequestSchema)
    .output(DescribeVolumesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
