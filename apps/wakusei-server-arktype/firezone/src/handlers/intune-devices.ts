import { os } from '@orpc/server'
import { type } from 'arktype'
import { IntuneDeviceListResponseSchema, IntuneDeviceResponseSchema } from '../components'

export const getIntuneDevicesId = os
  .route({
    method: 'GET',
    path: '/intune_devices/{id}',
    tags: ['Intune Devices'],
    summary: 'Show a synced Intune device',
    successDescription: 'Intune device response',
  })
  .input(type({ id: type('string') }))
  .output(IntuneDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntuneDevices = os
  .route({
    method: 'GET',
    path: '/intune_devices',
    tags: ['Intune Devices'],
    summary: 'List synced Intune devices',
    successDescription: 'Intune device response',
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
  .output(IntuneDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
