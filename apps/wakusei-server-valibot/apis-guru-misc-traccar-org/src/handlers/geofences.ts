import { os } from '@orpc/server'
import * as v from 'valibot'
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
      deviceId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      groupId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      refresh: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(GeofenceSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      area: v.optional(v.string()),
      attributes: v.optional(v.partial(v.object({}))),
      calendarId: v.optional(v.pipe(v.number(), v.integer())),
      description: v.optional(v.string()),
      name: v.optional(v.string()),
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
