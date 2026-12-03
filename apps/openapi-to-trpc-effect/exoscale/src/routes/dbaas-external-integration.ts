import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DbaasExternalIntegrationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalIntegrationRouter = t.router({
  getDbaasExternalIntegrationIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'integration-id': Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbaasExternalIntegrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
