import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const dbaasSettingsPgRouter = t.router({
  getDbaasSettingsPg: t.procedure
    .output(
      z.object({
        settings: z
          .object({
            pg: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'postgresql.conf configuration values' })
              .exactOptional(),
            pglookout: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'PGLookout settings' })
              .exactOptional(),
            pgbouncer: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'PGBouncer connection pooling settings' })
              .exactOptional(),
            timescaledb: z
              .object({
                properties: z.object({}).exactOptional(),
                additionalProperties: z.boolean().exactOptional(),
                type: z.string().exactOptional(),
                title: z.string().exactOptional(),
              })
              .meta({ description: 'TimescaleDB extension configuration values' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
