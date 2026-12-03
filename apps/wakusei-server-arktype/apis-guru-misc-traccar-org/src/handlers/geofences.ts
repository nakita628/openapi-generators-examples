import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'userId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'deviceId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'groupId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(GeofenceSchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'area?': type('string'),
      'attributes?': type({}),
      'calendarId?': type('number.integer'),
      'description?': type('string'),
      'name?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
