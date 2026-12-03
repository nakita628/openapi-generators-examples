import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateNumberBlockOrderRequestSchema,
  NumberBlockOrderSchema,
  PaginationMetaSchema,
} from '../components'

export const getNumberBlockOrders = os
  .route({
    method: 'GET',
    path: '/number_block_orders',
    tags: ['Number Block Orders'],
    summary: 'List number block orders',
    description: 'Get a paginated list of number block orders.',
    successDescription: 'Successful response with a list of number block orders.',
  })
  .input(
    type({
      'filter[status]?': type('string'),
      'filter[created_at][gt]?': type('string'),
      'filter[created_at][lt]?': type('string'),
      'filter[phone_numbers.starting_number]?': type('string'),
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
  .output(type({ 'data?': type(NumberBlockOrderSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNumberBlockOrders = os
  .route({
    method: 'POST',
    path: '/number_block_orders',
    tags: ['Number Block Orders'],
    summary: 'Create a number block order',
    description: 'Creates a phone number block order.',
    successDescription: 'Successful response with details about a number block order.',
  })
  .input(CreateNumberBlockOrderRequestSchema)
  .output(type({ 'data?': NumberBlockOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumberBlockOrdersNumberBlockOrderId = os
  .route({
    method: 'GET',
    path: '/number_block_orders/{number_block_order_id}',
    tags: ['Number Block Orders'],
    summary: 'Retrieve a number block order',
    description: 'Get an existing phone number block order.',
    successDescription: 'Successful response with details about a number block order.',
  })
  .input(type({ number_block_order_id: type('string') }))
  .output(type({ 'data?': NumberBlockOrderSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
