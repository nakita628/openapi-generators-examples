import { os } from '@orpc/server'
import { type } from 'arktype'
import { EndpointGetAppsIDSchema, EndpointGetAppsSchema } from '../components'

export const getApps = os
  .route({
    method: 'GET',
    path: '/apps',
    tags: ['apps'],
    description: 'Fetch all Daniapps that are currently in production mode.',
    successDescription: 'Valid Response',
  })
  .input(
    type({
      'offset?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      ),
    }),
  )
  .output(EndpointGetAppsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsID = os
  .route({
    method: 'GET',
    path: '/apps/{ID}',
    tags: ['apps'],
    description: 'Fetch an array of Daniapps that are currently in production mode.',
    successDescription: 'Valid Response',
  })
  .input(
    type({
      ID: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to(
                  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
                ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        ),
      ),
    }),
  )
  .output(EndpointGetAppsIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
