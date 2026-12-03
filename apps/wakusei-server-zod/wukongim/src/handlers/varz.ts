import { os } from '@orpc/server'
import * as z from 'zod'
import { SystemSettingsResponseSchema, VarzResponseSchema } from '../components'

export const getVarz = os
  .route({
    method: 'GET',
    path: '/varz',
    tags: ['Monitoring'],
    summary: 'Get System Variables',
    description: 'Get system variables and metrics',
    successDescription: 'System variables and metrics',
  })
  .input(
    z.object({
      show: z.literal('conn').exactOptional(),
      conn_limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      node_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(VarzResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVarzSetting = os
  .route({
    method: 'GET',
    path: '/varz/setting',
    tags: ['Monitoring'],
    summary: 'Get System Settings',
    description: 'Get system configuration settings',
    successDescription: 'System settings',
  })
  .output(SystemSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
