import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeviceSchema } from '../components'

export const getDevices = os
  .route({
    method: 'GET',
    path: '/devices',
    tags: ['devices'],
    description: 'List available devices',
    successDescription: 'List of: Device',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'name?': type('string'),
      'capability_media_type?': type('string'),
      'capability_speed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'capability_speed__lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'capability_speed__lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'capability_speed__gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'capability_speed__gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'facility?': type('string'),
      'pop?': type('string'),
      'metro_area_network?': type('string'),
    }),
  )
  .output(type(DeviceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesId = os
  .route({
    method: 'GET',
    path: '/devices/{id}',
    tags: ['devices'],
    description: 'Get a specific device identified by id',
    successDescription: 'Device',
  })
  .input(type({ id: type('string').describe('') }))
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
