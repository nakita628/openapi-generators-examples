import { os } from '@orpc/server'
import * as z from 'zod'
import { ConfigLogSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['Administration'],
    summary: 'Get configuration of the API.',
    description: '<br><br>',
    successDescription: 'standard HTTP response',
  })
  .input(z.object({ search: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConfig = os
  .route({
    method: 'POST',
    path: '/config',
    tags: ['Administration'],
    summary: 'Insert/update configuration key(s)/value(s) on the API.',
    successDescription: 'standard HTTP response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigLogs = os
  .route({
    method: 'GET',
    path: '/config/logs',
    tags: ['Administration'],
    summary: 'Get configuration change history of the API.',
    description: '<br><br>',
    successDescription: 'configlogs',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      type: z.string().exactOptional(),
      min_date: z.iso.date().exactOptional(),
      max_date: z.iso.date().exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      configlogs: z.array(ConfigLogSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
