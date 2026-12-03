import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeApplicationsRequestSchema, DescribeApplicationsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeApplicationsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeApplications: t.procedure
    .input(DescribeApplicationsRequestSchema)
    .output(DescribeApplicationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
