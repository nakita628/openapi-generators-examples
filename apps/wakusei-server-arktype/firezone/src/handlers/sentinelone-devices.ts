import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': type('string'),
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
  .input(type({ sentinelone_agent: type('string') }))
  .output(SentinelOneDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
