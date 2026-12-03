import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeEntitlementsRequestSchema, DescribeEntitlementsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeEntitlementsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeEntitlements: t.procedure
    .input(DescribeEntitlementsRequestSchema)
    .output(DescribeEntitlementsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
