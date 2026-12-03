import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListLunaClientsRequestSchema, ListLunaClientsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceListLunaClientsRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceListLunaClients: t.procedure
    .input(Schema.toStandardSchemaV1(ListLunaClientsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListLunaClientsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
