import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .output(z.array(DeviceListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
