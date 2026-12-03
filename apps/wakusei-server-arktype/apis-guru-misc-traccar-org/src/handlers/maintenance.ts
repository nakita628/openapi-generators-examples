import { os } from '@orpc/server'
import { type } from 'arktype'
import { MaintenanceSchema } from '../components'

export const getMaintenance = os
  .route({
    method: 'GET',
    path: '/maintenance',
    tags: ['Maintenance'],
    summary: 'Fetch a list of Maintenance',
    description: 'Without params, it returns a list of Maintenance the user has access to',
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
  .output(type(MaintenanceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMaintenance = os
  .route({
    method: 'POST',
    path: '/maintenance',
    tags: ['Maintenance'],
    summary: 'Create a Maintenance',
  })
  .input(MaintenanceSchema)
  .output(MaintenanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMaintenanceId = os
  .route({
    method: 'PUT',
    path: '/maintenance/{id}',
    tags: ['Maintenance'],
    summary: 'Update a Maintenance',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attributes?': type({}),
      'name?': type('string'),
      'period?': type('number'),
      'start?': type('number'),
      'type?': type('string'),
    }),
  )
  .output(MaintenanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMaintenanceId = os
  .route({
    method: 'DELETE',
    path: '/maintenance/{id}',
    tags: ['Maintenance'],
    summary: 'Delete a Maintenance',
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
