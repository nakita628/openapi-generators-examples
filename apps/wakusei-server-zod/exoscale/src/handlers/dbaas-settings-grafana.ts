import { os } from '@orpc/server'
import * as z from 'zod'

export const getDbaasSettingsGrafana = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-grafana',
    tags: ['dbaas'],
    summary: 'Get DBaaS Grafana settings',
    description: 'Get DBaaS Grafana settings',
    successDescription: '200',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
