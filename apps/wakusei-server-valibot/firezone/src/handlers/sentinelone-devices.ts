import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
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
  .input(v.object({ sentinelone_agent: v.string() }))
  .output(SentinelOneDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
