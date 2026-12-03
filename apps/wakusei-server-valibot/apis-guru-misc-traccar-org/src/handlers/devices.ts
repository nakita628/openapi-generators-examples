import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      uniqueId: v.optional(v.string()),
    }),
  )
  .output(v.array(DeviceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevices = os
  .route({ method: 'POST', path: '/devices', tags: ['Devices'], summary: 'Create a Device' })
  .input(DeviceSchema)
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesId = os
  .route({ method: 'PUT', path: '/devices/{id}', tags: ['Devices'], summary: 'Update a Device' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      attributes: v.optional(v.partial(v.object({}))),
      category: v.optional(v.string()),
      contact: v.optional(v.string()),
      disabled: v.optional(v.boolean()),
      geofenceIds: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      groupId: v.optional(v.pipe(v.number(), v.integer())),
      lastUpdate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
        ),
      ),
      model: v.optional(v.string()),
      name: v.optional(v.string()),
      phone: v.optional(v.string()),
      positionId: v.optional(v.pipe(v.number(), v.integer())),
      status: v.optional(v.string()),
      uniqueId: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      deviceId: v.optional(v.pipe(v.number(), v.integer())),
      hours: v.optional(v.number()),
      totalDistance: v.optional(v.pipe(v.number(), v.description('in meters'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
