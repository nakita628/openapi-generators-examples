import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeFleetsRequestSchema, DescribeFleetsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeFleetsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeFleets: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFleetsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFleetsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
