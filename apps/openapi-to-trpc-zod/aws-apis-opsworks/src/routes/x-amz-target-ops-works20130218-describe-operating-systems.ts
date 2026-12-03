import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeOperatingSystemsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeOperatingSystemsRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeOperatingSystems: t.procedure
    .output(DescribeOperatingSystemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
