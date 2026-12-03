import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeApplicationFleetAssociationsRequestSchema,
  DescribeApplicationFleetAssociationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsRouter = t.router(
  {
    postXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociations: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeApplicationFleetAssociationsRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeApplicationFleetAssociationsResultSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
