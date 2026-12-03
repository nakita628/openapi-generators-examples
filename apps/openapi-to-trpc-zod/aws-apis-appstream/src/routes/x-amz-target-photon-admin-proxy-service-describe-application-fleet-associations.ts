import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeApplicationFleetAssociationsRequestSchema,
  DescribeApplicationFleetAssociationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsRouter = t.router(
  {
    postXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociations: t.procedure
      .input(DescribeApplicationFleetAssociationsRequestSchema)
      .output(DescribeApplicationFleetAssociationsResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
