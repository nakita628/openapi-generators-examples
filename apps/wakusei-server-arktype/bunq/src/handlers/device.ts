import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeviceListingSchema, DeviceReadSchema } from '../components'

export const getDeviceItemId = os
  .route({
    method: 'GET',
    path: '/device/{itemId}',
    tags: ['device'],
    description: 'Get a single Device. A Device is either a DevicePhone or a DeviceServer.',
    successDescription:
      'Used to get a Device or a listing of Devices. Creating a DeviceServer should happen via /device-server',
  })
  .input(
    type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DeviceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevice = os
  .route({
    method: 'GET',
    path: '/device',
    tags: ['device'],
    description: 'Get a collection of Devices. A Device is either a DevicePhone or a DeviceServer.',
    successDescription:
      'Used to get a Device or a listing of Devices. Creating a DeviceServer should happen via /device-server',
  })
  .output(type(DeviceListingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
