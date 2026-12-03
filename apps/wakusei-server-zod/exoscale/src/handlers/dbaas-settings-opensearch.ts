import { os } from '@orpc/server'
import * as z from 'zod'

export const getDbaasSettingsOpensearch = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-opensearch',
    tags: ['dbaas'],
    summary: 'Get DBaaS OpenSearch settings',
    description: 'Get DBaaS OpenSearch settings',
    successDescription: '200',
  })
  .output(
    z.object({
      settings: z
        .object({
          opensearch: z
            .object({
              properties: z.object({}).exactOptional(),
              additionalProperties: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              title: z.string().exactOptional(),
            })
            .meta({ description: 'OpenSearch configuration values' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
