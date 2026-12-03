import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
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
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
