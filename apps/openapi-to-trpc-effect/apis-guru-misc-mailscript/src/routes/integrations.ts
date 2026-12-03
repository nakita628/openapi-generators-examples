import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAllIntegrationsResponseSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure
    .output(Schema.toStandardSchemaV1(GetAllIntegrationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsIntegration: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ integration: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
