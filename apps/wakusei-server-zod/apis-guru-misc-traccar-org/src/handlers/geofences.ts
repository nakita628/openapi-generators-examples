import { os } from '@orpc/server'
import * as z from 'zod'
import { GeofenceSchema } from '../components'

export const getGeofences = os
  .route({
    method: 'GET',
    path: '/geofences',
    tags: ['Geofences'],
    summary: 'Fetch a list of Geofences',
    description: 'Without params, it returns a list of Geofences the user has access to',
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
      deviceId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      groupId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      refresh: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(GeofenceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGeofences = os
  .route({ method: 'POST', path: '/geofences', tags: ['Geofences'], summary: 'Create a Geofence' })
  .input(GeofenceSchema)
  .output(GeofenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGeofencesId = os
  .route({
    method: 'PUT',
    path: '/geofences/{id}',
    tags: ['Geofences'],
    summary: 'Update a Geofence',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      area: z.string().exactOptional(),
      attributes: z.object({}).exactOptional(),
      calendarId: z.int().exactOptional(),
      description: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(GeofenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGeofencesId = os
  .route({
    method: 'DELETE',
    path: '/geofences/{id}',
    tags: ['Geofences'],
    summary: 'Delete a Geofence',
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
