import { os } from '@orpc/server'
import * as z from 'zod'

export const getDbaasSettingsMysql = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-mysql',
    tags: ['dbaas'],
    summary: 'Get DBaaS MySQL settings',
    description: 'Get DBaaS MySQL settings',
    successDescription: '200',
  })
  .output(
    z.object({
      settings: z
        .object({
          mysql: z
            .object({
              properties: z.object({}).exactOptional(),
              additionalProperties: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              title: z.string().exactOptional(),
            })
            .meta({ description: 'mysql.conf configuration values' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
