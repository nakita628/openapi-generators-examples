import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefenderDeviceListResponseSchema, DefenderDeviceResponseSchema } from '../components'

export const getDefenderDevices = os
  .route({
    method: 'GET',
    path: '/defender_devices',
    tags: ['Defender Devices'],
    summary: 'List synced Defender devices',
    successDescription: 'Defender device response',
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
  .output(DefenderDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDefenderDevicesDefenderDevice = os
  .route({
    method: 'GET',
    path: '/defender_devices/{defender_device}',
    tags: ['Defender Devices'],
    summary: 'Show a synced Defender device',
    successDescription: 'Defender device response',
  })
  .input(type({ defender_device: type('string') }))
  .output(DefenderDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
