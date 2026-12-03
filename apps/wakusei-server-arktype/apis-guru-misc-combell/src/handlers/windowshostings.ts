import { os } from '@orpc/server'
import { type } from 'arktype'
import { WindowsHostingDetailSchema, WindowsHostingSchema } from '../components'

export const getWindowshostings = os
  .route({
    method: 'GET',
    path: '/windowshostings',
    tags: ['Windows hostings'],
    summary: 'Overview of windows hostings',
    successDescription: 'Success',
  })
  .input(
    type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
    }),
  )
  .output(type(WindowsHostingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWindowshostingsDomainName = os
  .route({
    method: 'GET',
    path: '/windowshostings/{domainName}',
    tags: ['Windows hostings'],
    summary: 'Windows hosting detail',
    successDescription: 'Success',
  })
  .input(
    type({
      domainName: type('string'),
      domain_name: type('string').describe('The Windows hosting domain name.'),
    }),
  )
  .output(WindowsHostingDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
