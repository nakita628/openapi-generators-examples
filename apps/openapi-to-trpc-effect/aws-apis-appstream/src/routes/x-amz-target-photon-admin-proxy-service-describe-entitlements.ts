import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeEntitlementsRequestSchema, DescribeEntitlementsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeEntitlementsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeEntitlements: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEntitlementsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEntitlementsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
