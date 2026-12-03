import { os } from '@orpc/server'
import * as z from 'zod'
import { DeviceSchema } from '../components'

export const getDevices = os
  .route({
    method: 'GET',
    path: '/devices',
    tags: ['Devices'],
    summary: 'Fetch a list of Devices',
    description: "Without any params, returns a list of the user's devices",
  })
  .input(
    z.object({
      all: z.stringbool().exactOptional(),
      userId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      uniqueId: z.string().exactOptional(),
    }),
  )
  .output(z.array(DeviceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevices = os
  .route({ method: 'POST', path: '/devices', tags: ['Devices'], summary: 'Create a Device' })
  .input(DeviceSchema)
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesId = os
  .route({ method: 'PUT', path: '/devices/{id}', tags: ['Devices'], summary: 'Update a Device' })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attributes: z.object({}).exactOptional(),
      category: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      disabled: z.boolean().exactOptional(),
      geofenceIds: z.array(z.int()).exactOptional(),
      groupId: z.int().exactOptional(),
      lastUpdate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
        .exactOptional(),
      model: z.string().exactOptional(),
      name: z.string().exactOptional(),
      phone: z.string().exactOptional(),
      positionId: z.int().exactOptional(),
      status: z.string().exactOptional(),
      uniqueId: z.string().exactOptional(),
    }),
  )
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevicesId = os
  .route({
    method: 'DELETE',
    path: '/devices/{id}',
    tags: ['Devices'],
    summary: 'Delete a Device',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesIdAccumulators = os
  .route({
    method: 'PUT',
    path: '/devices/{id}/accumulators',
    tags: ['Devices'],
    summary: 'Update total distance and hours of the Device',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      deviceId: z.int().exactOptional(),
      hours: z.number().exactOptional(),
      totalDistance: z.number().meta({ description: 'in meters' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
