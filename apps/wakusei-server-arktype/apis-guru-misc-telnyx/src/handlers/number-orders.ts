import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateNumberOrderRequestSchema,
  NumberOrderSchema,
  NumberOrderWithPhoneNumbersSchema,
  PaginationMetaSchema,
  PhoneNumberSchema,
} from '../components'

export const getNumberOrders = os
  .route({
    method: 'GET',
    path: '/number_orders',
    tags: ['Number Orders'],
    summary: 'List number orders',
    description: 'Get a paginated list of number orders.',
    successDescription: 'Successful response with a list of number orders.',
  })
  .input(
    type({
      'filter[status]?': type('string'),
      'filter[created_at][gt]?': type('string'),
      'filter[created_at][lt]?': type('string'),
      'filter[phone_numbers_count]?': type('string'),
      'filter[customer_reference]?': type('string'),
      'filter[requirements_met]?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  .output(type({ 'data?': type(NumberOrderSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNumberOrders = os
  .route({
    method: 'POST',
    path: '/number_orders',
    tags: ['Number Orders'],
    summary: 'Create a number order',
    description: 'Creates a phone number order.',
    successDescription: 'Successful response with details about a number order.',
  })
  .input(CreateNumberOrderRequestSchema)
  .output(type({ 'data?': NumberOrderWithPhoneNumbersSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumberOrdersNumberOrderId = os
  .route({
    method: 'GET',
    path: '/number_orders/{number_order_id}',
    tags: ['Number Orders'],
    summary: 'Retrieve a number order',
    description: 'Get an existing phone number order.',
    successDescription: 'Successful response with details about a number order.',
  })
  .input(type({ number_order_id: type('string') }))
  .output(type({ 'data?': NumberOrderWithPhoneNumbersSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNumberOrdersNumberOrderId = os
  .route({
    method: 'PATCH',
    path: '/number_orders/{number_order_id}',
    tags: ['Number Orders'],
    summary: 'Update a number order',
    description: 'Updates a phone number order.',
    successDescription: 'Successful response with details about a number order.',
  })
  .input(
    type({
      number_order_id: type('string'),
      'created_at?': type('string').describe(
        'An ISO 8901 datetime string denoting when the number order was created.',
      ),
      'customer_reference?': type('string').describe(
        'A customer reference string for customer look ups.',
      ),
      'id?': type('string.uuid'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'phone_numbers_count?': type('number.integer').describe(
        'The count of phone numbers in the number order.',
      ),
      'record_type?': type('string'),
      'requirements_met?': type('boolean').describe(
        'True if all requirements are met for every phone number, false otherwise.',
      ),
      'status?': type("'pending' | 'success' | 'failure'").describe('The status of the order.'),
      'updated_at?': type('string').describe(
        'An ISO 8901 datetime string for when the number order was updated.',
      ),
    }),
  )
  .output(type({ 'data?': NumberOrderWithPhoneNumbersSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
