import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filter[status]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['pending'] }))),
      'filter[created_at][gt]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'] })),
      ),
      'filter[created_at][lt]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'] })),
      ),
      'filter[phone_numbers.starting_number]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['+19705555000'] })),
      ),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(NumberBlockOrderSchema), meta: PaginationMetaSchema })),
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
  .output(v.partial(v.object({ data: NumberBlockOrderSchema })))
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
  .input(v.object({ number_block_order_id: v.string() }))
  .output(v.partial(v.object({ data: NumberBlockOrderSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
