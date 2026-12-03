import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAssociatedFleetsRequestSchema, ListAssociatedFleetsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceListAssociatedFleetsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceListAssociatedFleets: t.procedure
    .input(Schema.toStandardSchemaV1(ListAssociatedFleetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListAssociatedFleetsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
