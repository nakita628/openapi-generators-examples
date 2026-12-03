import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const dbaasIntegrationSettingsRouter = t.router({
  getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType: t.procedure
    .input(
      v.object({
        'integration-type': v.string(),
        'source-type': v.string(),
        'dest-type': v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          settings: v.pipe(
            v.partial(
              v.object({
                properties: v.object({}),
                additionalProperties: v.boolean(),
                type: v.string(),
                title: v.string(),
              }),
            ),
            v.description(
              'The JSON schema representing the settings for the given integration type, source, and destination service types.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
