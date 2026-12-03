import { os } from '@orpc/server'
import { type } from 'arktype'
import { IruDeviceListResponseSchema, IruDeviceResponseSchema } from '../components'

export const getIruDevicesId = os
  .route({
    method: 'GET',
    path: '/iru_devices/{id}',
    tags: ['Iru Devices'],
    summary: 'Show a synced Iru device',
    successDescription: 'Iru device response',
  })
  .input(type({ id: type('string') }))
  .output(IruDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIruDevices = os
  .route({
    method: 'GET',
    path: '/iru_devices',
    tags: ['Iru Devices'],
    summary: 'List synced Iru devices',
    successDescription: 'Iru device response',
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
  .output(IruDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
