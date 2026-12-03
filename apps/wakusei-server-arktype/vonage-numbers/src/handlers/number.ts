import { os } from '@orpc/server'
import { type } from 'arktype'
import { AvailableNumbersSchema, CountrySchema, ResponseSchema } from '../components'

export const postNumberBuy = os
  .route({
    method: 'POST',
    path: '/number/buy',
    summary: 'Buy a number',
    description: 'Request to purchase a specific inbound number.',
  })
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNumberCancel = os
  .route({
    method: 'POST',
    path: '/number/cancel',
    summary: 'Cancel a number',
    description: 'Cancel your subscription for a specific inbound number.',
  })
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumberSearch = os
  .route({
    method: 'GET',
    path: '/number/search',
    summary: 'Search available numbers',
    description: 'Retrieve inbound numbers that are available for the specified country.',
  })
  .input(
    type({
      country: CountrySchema,
      'type?': type("'landline' | 'mobile-lvn' | 'landline-toll-free'"),
      'pattern?': type('string'),
      'search_pattern?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
      'features?': type(
        "'SMS' | 'VOICE' | 'SMS,VOICE' | 'MMS' | 'SMS,MMS' | 'VOICE,MMS' | 'SMS,MMS,VOICE'",
      ),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(AvailableNumbersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNumberUpdate = os
  .route({
    method: 'POST',
    path: '/number/update',
    summary: 'Update a number',
    description: 'Change the behaviour of a number that you own.',
  })
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
