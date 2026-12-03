import { os } from '@orpc/server'
import * as z from 'zod'

export const getDbaasSettingsPg = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-pg',
    tags: ['dbaas'],
    summary: 'Get DBaaS PostgreSQL settings',
    description: 'Get DBaaS PostgreSQL settings',
    successDescription: '200',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
