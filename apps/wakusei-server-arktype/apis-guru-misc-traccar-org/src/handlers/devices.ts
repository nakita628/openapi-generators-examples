import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'userId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'uniqueId?': type('string'),
    }),
  )
  .output(type(DeviceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevices = os
  .route({ method: 'POST', path: '/devices', tags: ['Devices'], summary: 'Create a Device' })
  .input(DeviceSchema)
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesId = os
  .route({ method: 'PUT', path: '/devices/{id}', tags: ['Devices'], summary: 'Update a Device' })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attributes?': type({}),
      'category?': type('string'),
      'contact?': type('string'),
      'disabled?': type('boolean'),
      'geofenceIds?': type('number.integer[]'),
      'groupId?': type('number.integer'),
      'lastUpdate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
      'model?': type('string'),
      'name?': type('string'),
      'phone?': type('string'),
      'positionId?': type('number.integer'),
      'status?': type('string'),
      'uniqueId?': type('string'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'deviceId?': type('number.integer'),
      'hours?': type('number'),
      'totalDistance?': type('number').describe('in meters'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
