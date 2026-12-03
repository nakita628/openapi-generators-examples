import { initTRPC, TRPCError } from '@trpc/server'
import { ListAssociatedFleetsRequestSchema, ListAssociatedFleetsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceListAssociatedFleetsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceListAssociatedFleets: t.procedure
    .input(ListAssociatedFleetsRequestSchema)
    .output(ListAssociatedFleetsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
