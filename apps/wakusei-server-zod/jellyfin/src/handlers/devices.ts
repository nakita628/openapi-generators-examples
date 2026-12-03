import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeviceInfoDtoQueryResultSchema,
  DeviceInfoDtoSchema,
  DeviceOptionsDtoSchema,
} from '../components'

export const getDevices = os
  .route({
    method: 'GET',
    path: '/Devices',
    tags: ['Device'],
    summary: 'Get Devices.',
    successDescription: 'Devices retrieved.',
  })
  .input(z.object({ userId: z.uuid().exactOptional() }))
  .output(DeviceInfoDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevices = os
  .route({
    method: 'DELETE',
    path: '/Devices',
    tags: ['Device'],
    summary: 'Deletes devices.',
    successStatus: 204,
    successDescription: 'Device deleted.',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesInfo = os
  .route({
    method: 'GET',
    path: '/Devices/Info',
    tags: ['Device'],
    summary: 'Get info for a device.',
    successDescription: 'Device info retrieved.',
  })
  .input(z.object({ id: z.string() }))
  .output(DeviceInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesOptions = os
  .route({
    method: 'GET',
    path: '/Devices/Options',
    tags: ['Device'],
    summary: 'Get options for a device.',
    successDescription: 'Device options retrieved.',
  })
  .input(z.object({ id: z.string() }))
  .output(DeviceOptionsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesOptions = os
  .route({
    method: 'POST',
    path: '/Devices/Options',
    tags: ['Device'],
    summary: 'Update device options.',
    successStatus: 204,
    successDescription: 'Device options updated.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
