import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const dbaasSettingsClickhouseRouter = t.router({
  getDbaasSettingsClickhouse: t.procedure
    .output(
      z.object({
        settings: z
          .object({
            clickhouse: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'ClickHouse configuration values' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
