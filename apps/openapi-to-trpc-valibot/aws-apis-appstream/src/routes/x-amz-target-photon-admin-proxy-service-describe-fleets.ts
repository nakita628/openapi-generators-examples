import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeFleetsRequestSchema, DescribeFleetsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeFleetsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeFleets: t.procedure
    .input(DescribeFleetsRequestSchema)
    .output(DescribeFleetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
