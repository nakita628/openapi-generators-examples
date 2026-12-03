import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationMetaSchema, SIMCardOrderSchema, SimCardOrderCreateSchema } from '../components'

export const getSimCardOrders = os
  .route({
    method: 'GET',
    path: '/sim_card_orders',
    tags: ['SIM Card Orders'],
    summary: 'Get all SIM card orders',
    description: 'Get all SIM card orders according to filters.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'filter[created_at]?': type('string'),
      'filter[updated_at]?': type('string'),
      'filter[quantity]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[cost.amount]?': type('string'),
      'filter[cost.currency]?': type('string'),
      'filter[address.id]?': type('string'),
      'filter[address.street_address]?': type('string'),
      'filter[address.extended_address]?': type('string'),
      'filter[address.locality]?': type('string'),
      'filter[address.administrative_area]?': type('string'),
      'filter[address.country_code]?': type('string'),
      'filter[address.postal_code]?': type('string'),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'data?': type(SIMCardOrderSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimCardOrders = os
  .route({
    method: 'POST',
    path: '/sim_card_orders',
    tags: ['SIM Card Orders'],
    summary: 'Create a SIM card order',
    description: 'Creates a new order for SIM cards.',
    successDescription: 'Successful Response',
  })
  .input(SimCardOrderCreateSchema)
  .output(type({ 'data?': SIMCardOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimCardOrdersId = os
  .route({
    method: 'GET',
    path: '/sim_card_orders/{id}',
    tags: ['SIM Card Orders'],
    summary: 'Get a single SIM card order',
    description: 'Get a single SIM card order by its ID.',
    successDescription: 'Successful Response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': SIMCardOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
