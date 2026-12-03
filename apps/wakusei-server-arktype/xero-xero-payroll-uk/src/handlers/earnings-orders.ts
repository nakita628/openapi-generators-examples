import { os } from '@orpc/server'
import { type } from 'arktype'
import { EarningsOrderObjectSchema, EarningsOrdersSchema } from '../components'

export const getEarningsOrders = os
  .route({
    method: 'GET',
    path: '/EarningsOrders',
    tags: ['PayrollUk'],
    summary: 'Retrieves earnings orders',
    successDescription: 'search results matching criteria',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(EarningsOrdersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEarningsOrdersId = os
  .route({
    method: 'GET',
    path: '/EarningsOrders/{id}',
    tags: ['PayrollUk'],
    summary: 'Retrieves a specific earnings orders by using a unique earnings orders id',
    successDescription: 'search results matching criteria',
  })
  .input(type({ id: type('string.uuid') }))
  .output(EarningsOrderObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
