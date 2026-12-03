import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeviceListingSchema, DeviceReadSchema } from '../components'

export const getDevice = os
  .route({
    method: 'GET',
    path: '/device',
    tags: ['device'],
    description: 'Get a collection of Devices. A Device is either a DevicePhone or a DeviceServer.',
    successDescription:
      'Used to get a Device or a listing of Devices. Creating a DeviceServer should happen via /device-server',
  })
  .output(v.array(DeviceListingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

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
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(DeviceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
