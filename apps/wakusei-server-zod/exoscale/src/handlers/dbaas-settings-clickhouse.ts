import { os } from '@orpc/server'
import * as z from 'zod'

export const getDbaasSettingsClickhouse = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-clickhouse',
    tags: ['dbaas'],
    summary: '[BETA] Get DBaaS ClickHouse settings',
    successDescription: '200',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
