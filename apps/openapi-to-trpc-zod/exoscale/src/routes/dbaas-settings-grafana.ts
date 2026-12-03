import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const dbaasSettingsGrafanaRouter = t.router({
  getDbaasSettingsGrafana: t.procedure
    .output(
      z.object({
        settings: z
          .object({
            grafana: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'Grafana configuration values' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
