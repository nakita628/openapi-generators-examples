import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DbaasIntegrationSettingsDatadogSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalIntegrationSettingsDatadogRouter = t.router({
  getDbaasExternalIntegrationSettingsDatadogIntegrationId: t.procedure
    .input(
      v.object({
        'integration-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ settings: DbaasIntegrationSettingsDatadogSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasExternalIntegrationSettingsDatadogIntegrationId: t.procedure
    .input(
      v.object({
        'integration-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        settings: v.optional(DbaasIntegrationSettingsDatadogSchema),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
