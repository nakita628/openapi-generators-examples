import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DbaasExternalIntegrationSchema, DbaasServiceNameSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalIntegrationsRouter = t.router({
  getDbaasExternalIntegrationsServiceName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'external-integrations': Schema.optionalKey(Schema.Array(DbaasExternalIntegrationSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
