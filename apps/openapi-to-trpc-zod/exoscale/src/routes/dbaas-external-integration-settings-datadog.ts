import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasIntegrationSettingsDatadogSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalIntegrationSettingsDatadogRouter = t.router({
  getDbaasExternalIntegrationSettingsDatadogIntegrationId: t.procedure
    .input(z.object({ 'integration-id': z.uuid() }))
    .output(z.object({ settings: DbaasIntegrationSettingsDatadogSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasExternalIntegrationSettingsDatadogIntegrationId: t.procedure
    .input(
      z.object({
        'integration-id': z.uuid(),
        settings: DbaasIntegrationSettingsDatadogSchema.exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
