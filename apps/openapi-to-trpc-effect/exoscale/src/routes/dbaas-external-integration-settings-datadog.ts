import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DbaasIntegrationSettingsDatadogSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalIntegrationSettingsDatadogRouter = t.router({
  getDbaasExternalIntegrationSettingsDatadogIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'integration-id': Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ settings: Schema.optionalKey(DbaasIntegrationSettingsDatadogSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasExternalIntegrationSettingsDatadogIntegrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'integration-id': Schema.String.check(Schema.isUUID()),
          settings: Schema.optionalKey(DbaasIntegrationSettingsDatadogSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
