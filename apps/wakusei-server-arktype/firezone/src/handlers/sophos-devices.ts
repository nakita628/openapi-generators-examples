import { os } from '@orpc/server'
import { type } from 'arktype'
import { SophosDeviceListResponseSchema, SophosDeviceResponseSchema } from '../components'

export const getSophosDevicesId = os
  .route({
    method: 'GET',
    path: '/sophos_devices/{id}',
    tags: ['Sophos Devices'],
    summary: 'Show a synced Sophos device',
    successDescription: 'Sophos device response',
  })
  .input(type({ id: type('string') }))
  .output(SophosDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSophosDevices = os
  .route({
    method: 'GET',
    path: '/sophos_devices',
    tags: ['Sophos Devices'],
    summary: 'List synced Sophos devices',
    successDescription: 'Sophos device response',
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
  .output(SophosDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
