import { os } from '@orpc/server'
import { type } from 'arktype'
import { SantaDeviceListResponseSchema, SantaDeviceResponseSchema } from '../components'

export const getSantaDevices = os
  .route({
    method: 'GET',
    path: '/santa_devices',
    tags: ['Santa Devices'],
    summary: 'List synced Santa devices',
    successDescription: 'Santa device response',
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
  .output(SantaDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSantaDevicesId = os
  .route({
    method: 'GET',
    path: '/santa_devices/{id}',
    tags: ['Santa Devices'],
    summary: 'Show a synced Santa device',
    successDescription: 'Santa device response',
  })
  .input(type({ id: type('string') }))
  .output(SantaDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
