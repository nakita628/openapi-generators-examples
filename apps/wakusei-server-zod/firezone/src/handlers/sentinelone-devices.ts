import { os } from '@orpc/server'
import * as z from 'zod'
import { SentinelOneDeviceListResponseSchema, SentinelOneDeviceResponseSchema } from '../components'

export const getSentineloneDevices = os
  .route({
    method: 'GET',
    path: '/sentinelone_devices',
    tags: ['SentinelOne Devices'],
    summary: 'List synced SentinelOne devices',
    successDescription: 'SentinelOne device response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
    }),
  )
  .output(SentinelOneDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSentineloneDevicesSentineloneAgent = os
  .route({
    method: 'GET',
    path: '/sentinelone_devices/{sentinelone_agent}',
    tags: ['SentinelOne Devices'],
    summary: 'Show a synced SentinelOne device',
    successDescription: 'SentinelOne device response',
  })
  .input(z.object({ sentinelone_agent: z.string() }))
  .output(SentinelOneDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
