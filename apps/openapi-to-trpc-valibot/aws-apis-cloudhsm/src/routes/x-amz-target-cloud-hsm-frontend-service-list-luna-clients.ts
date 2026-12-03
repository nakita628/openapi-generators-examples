import { initTRPC, TRPCError } from '@trpc/server'
import { ListLunaClientsRequestSchema, ListLunaClientsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceListLunaClientsRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceListLunaClients: t.procedure
    .input(ListLunaClientsRequestSchema)
    .output(ListLunaClientsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
