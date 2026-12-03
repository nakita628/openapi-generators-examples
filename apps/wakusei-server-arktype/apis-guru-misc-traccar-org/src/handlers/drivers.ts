import { os } from '@orpc/server'
import { type } from 'arktype'
import { DriverSchema } from '../components'

export const getDrivers = os
  .route({
    method: 'GET',
    path: '/drivers',
    tags: ['Drivers'],
    summary: 'Fetch a list of Drivers',
    description: 'Without params, it returns a list of Drivers the user has access to',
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
  .output(type(DriverSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDrivers = os
  .route({ method: 'POST', path: '/drivers', tags: ['Drivers'], summary: 'Create a Driver' })
  .input(DriverSchema)
  .output(DriverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDriversId = os
  .route({ method: 'PUT', path: '/drivers/{id}', tags: ['Drivers'], summary: 'Update a Driver' })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attributes?': type({}),
      'name?': type('string'),
      'uniqueId?': type('string'),
    }),
  )
  .output(DriverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDriversId = os
  .route({
    method: 'DELETE',
    path: '/drivers/{id}',
    tags: ['Drivers'],
    summary: 'Delete a Driver',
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
