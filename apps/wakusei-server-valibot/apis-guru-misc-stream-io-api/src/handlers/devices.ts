import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateDeviceRequestSchema, ListDevicesResponseSchema, ResponseSchema } from '../components'

export const getDevices = os
  .route({
    method: 'GET',
    path: '/devices',
    tags: ['Devices'],
    summary: 'List devices',
    description: 'Returns all available devices',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.description('**Server-side only**. User ID which server acts upon'),
          v.metadata({ writeOnly: true }),
        ),
      ),
    }),
  )
  .output(ListDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevices = os
  .route({
    method: 'POST',
    path: '/devices',
    tags: ['Devices', 'Push'],
    summary: 'Create device',
    description:
      'Adds a new device to a user, if the same device already exists the call will have no effect',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreateDeviceRequestSchema)
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevices = os
  .route({
    method: 'DELETE',
    path: '/devices',
    tags: ['Devices'],
    summary: 'Delete device',
    description: 'Deletes device',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(v.string(), v.description('Device ID to delete'), v.metadata({ writeOnly: true })),
      ),
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.description('**Server-side only**. User ID which server acts upon'),
          v.metadata({ writeOnly: true }),
        ),
      ),
    }),
  )
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
