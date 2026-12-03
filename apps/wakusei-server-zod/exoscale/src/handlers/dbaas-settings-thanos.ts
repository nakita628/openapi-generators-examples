import { os } from '@orpc/server'
import * as z from 'zod'

export const getDbaasSettingsThanos = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-thanos',
    tags: ['dbaas'],
    summary: 'Get DBaaS Thanos settings',
    description: 'Get DBaaS Thanos settings',
    successDescription: '200',
  })
  .output(
    z.object({
      settings: z
        .object({
          thanos: z
            .object({
              properties: z.object({}).exactOptional(),
              additionalProperties: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              title: z.string().exactOptional(),
            })
            .meta({ description: 'Thanos configuration values' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
