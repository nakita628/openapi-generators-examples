import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      supportsSync: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          v.description('Gets or sets a value indicating whether [supports synchronize].'),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Gets or sets the user identifier.'),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Device Id.')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesInfo = os
  .route({
    method: 'GET',
    path: '/Devices/Info',
    tags: ['Devices'],
    summary: 'Get info for a device.',
    successDescription: 'Device info retrieved.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Device Id.')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Device Id.')) }))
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
    v.object({
      id: v.pipe(v.string(), v.description('Device Id.')),
      CustomName: v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
