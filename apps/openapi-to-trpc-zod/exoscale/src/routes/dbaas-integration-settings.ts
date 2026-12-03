import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const dbaasIntegrationSettingsRouter = t.router({
  getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType: t.procedure
    .input(
      z.object({
        'integration-type': z.string(),
        'source-type': z.string(),
        'dest-type': z.string(),
      }),
    )
    .output(
      z.object({
        settings: z
          .object({
            properties: z.object({}).exactOptional(),
            additionalProperties: z.boolean().exactOptional(),
            type: z.string().exactOptional(),
            title: z.string().exactOptional(),
          })
          .meta({
            description:
              'The JSON schema representing the settings for the given integration type, source, and destination service types.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
