import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'filter[status]': z
        .string()
        .meta({ examples: ['pending'] })
        .exactOptional(),
      'filter[created_at][gt]': z
        .string()
        .meta({ examples: ['2018-01-01T00:00:00.000000Z'] })
        .exactOptional(),
      'filter[created_at][lt]': z
        .string()
        .meta({ examples: ['2018-01-01T00:00:00.000000Z'] })
        .exactOptional(),
      'filter[phone_numbers.starting_number]': z
        .string()
        .meta({ examples: ['+19705555000'] })
        .exactOptional(),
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
      data: z.array(NumberBlockOrderSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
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
  .output(z.object({ data: NumberBlockOrderSchema.exactOptional() }))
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
  .input(z.object({ number_block_order_id: z.string() }))
  .output(z.object({ data: NumberBlockOrderSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
