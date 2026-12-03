import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'filter[status]': z.string().exactOptional(),
      'filter[created_at][gt]': z.string().exactOptional(),
      'filter[created_at][lt]': z.string().exactOptional(),
      'filter[phone_numbers_count]': z.string().exactOptional(),
      'filter[customer_reference]': z.string().exactOptional(),
      'filter[requirements_met]': z.stringbool().exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(NumberOrderSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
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
  .output(z.object({ data: NumberOrderWithPhoneNumbersSchema.exactOptional() }))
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
  .input(z.object({ number_order_id: z.string() }))
  .output(z.object({ data: NumberOrderWithPhoneNumbersSchema.exactOptional() }))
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
    z.object({
      number_order_id: z.string(),
      created_at: z
        .string()
        .meta({
          description: 'An ISO 8901 datetime string denoting when the number order was created.',
          examples: ['2018-01-01T00:00:00.000000Z'],
          readOnly: true,
        })
        .exactOptional(),
      customer_reference: z
        .string()
        .meta({
          description: 'A customer reference string for customer look ups.',
          examples: ['MY REF 001'],
        })
        .exactOptional(),
      id: z
        .uuid()
        .meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true })
        .exactOptional(),
      phone_numbers: z.array(PhoneNumberSchema).meta({ writeOnly: true }).exactOptional(),
      phone_numbers_count: z
        .int()
        .meta({
          description: 'The count of phone numbers in the number order.',
          examples: [1],
          readOnly: true,
        })
        .exactOptional(),
      record_type: z
        .string()
        .meta({ examples: ['number_order'], readOnly: true })
        .exactOptional(),
      requirements_met: z
        .boolean()
        .meta({
          description: 'True if all requirements are met for every phone number, false otherwise.',
          examples: [true],
          readOnly: true,
        })
        .exactOptional(),
      status: z
        .enum(['pending', 'success', 'failure'])
        .meta({ description: 'The status of the order.', readOnly: true })
        .exactOptional(),
      updated_at: z
        .string()
        .meta({
          description: 'An ISO 8901 datetime string for when the number order was updated.',
          examples: ['2018-01-01T00:00:00.000000Z'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: NumberOrderWithPhoneNumbersSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
