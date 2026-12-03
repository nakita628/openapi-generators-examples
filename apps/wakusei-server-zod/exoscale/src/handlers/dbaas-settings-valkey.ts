import { os } from '@orpc/server'
import * as z from 'zod'

export const getDbaasSettingsValkey = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-valkey',
    tags: ['dbaas'],
    summary: 'Get DBaaS Valkey settings',
    description: 'Returns the default settings for Valkey.',
    successDescription: '200',
  })
  .output(
    z.object({
      settings: z
        .object({
          valkey: z
            .object({
              properties: z.object({}).exactOptional(),
              additionalProperties: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              title: z.string().exactOptional(),
            })
            .meta({ description: 'Valkey configuration values' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
