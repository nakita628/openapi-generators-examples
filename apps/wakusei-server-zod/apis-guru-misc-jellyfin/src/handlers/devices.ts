import { os } from '@orpc/server'
import * as z from 'zod'
import { DeviceInfoQueryResultSchema, DeviceInfoSchema, DeviceOptionsSchema } from '../components'

export const getDevices = os
  .route({
    method: 'GET',
    path: '/Devices',
    tags: ['Devices'],
    summary: 'Get Devices.',
    successDescription: 'Devices retrieved.',
  })
  .input(
    z.object({
      supportsSync: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({
              description: 'Gets or sets a value indicating whether [supports synchronize].',
            }),
        )
        .exactOptional(),
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Gets or sets the user identifier.' })
        .exactOptional(),
    }),
  )
  .output(DeviceInfoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevices = os
  .route({
    method: 'DELETE',
    path: '/Devices',
    tags: ['Devices'],
    summary: 'Deletes a device.',
    successStatus: 204,
    successDescription: 'Device deleted.',
  })
  .input(z.object({ id: z.string().meta({ description: 'Device Id.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesInfo = os
  .route({
    method: 'GET',
    path: '/Devices/Info',
    tags: ['Devices'],
    summary: 'Get info for a device.',
    successDescription: 'Device info retrieved.',
  })
  .input(z.object({ id: z.string().meta({ description: 'Device Id.' }) }))
  .output(DeviceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesOptions = os
  .route({
    method: 'GET',
    path: '/Devices/Options',
    tags: ['Devices'],
    summary: 'Get options for a device.',
    successDescription: 'Device options retrieved.',
  })
  .input(z.object({ id: z.string().meta({ description: 'Device Id.' }) }))
  .output(DeviceOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesOptions = os
  .route({
    method: 'POST',
    path: '/Devices/Options',
    tags: ['Devices'],
    summary: 'Update device options.',
    successStatus: 204,
    successDescription: 'Device options updated.',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Device Id.' }),
      CustomName: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
