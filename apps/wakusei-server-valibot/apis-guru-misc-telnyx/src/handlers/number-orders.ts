import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filter[status]': v.optional(v.string()),
      'filter[created_at][gt]': v.optional(v.string()),
      'filter[created_at][lt]': v.optional(v.string()),
      'filter[phone_numbers_count]': v.optional(v.string()),
      'filter[customer_reference]': v.optional(v.string()),
      'filter[requirements_met]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .output(v.partial(v.object({ data: v.array(NumberOrderSchema), meta: PaginationMetaSchema })))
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
  .output(v.partial(v.object({ data: NumberOrderWithPhoneNumbersSchema })))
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
  .input(v.object({ number_order_id: v.string() }))
  .output(v.partial(v.object({ data: NumberOrderWithPhoneNumbersSchema })))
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
    v.object({
      number_order_id: v.string(),
      created_at: v.optional(
        v.pipe(
          v.string(),
          v.description('An ISO 8901 datetime string denoting when the number order was created.'),
          v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
        ),
      ),
      customer_reference: v.optional(
        v.pipe(
          v.string(),
          v.description('A customer reference string for customer look ups.'),
          v.metadata({ examples: ['MY REF 001'] }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'], readOnly: true }),
        ),
      ),
      phone_numbers: v.optional(
        v.pipe(v.array(PhoneNumberSchema), v.metadata({ writeOnly: true })),
      ),
      phone_numbers_count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The count of phone numbers in the number order.'),
          v.metadata({ examples: [1], readOnly: true }),
        ),
      ),
      record_type: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['number_order'], readOnly: true })),
      ),
      requirements_met: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'True if all requirements are met for every phone number, false otherwise.',
          ),
          v.metadata({ examples: [true], readOnly: true }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['pending', 'success', 'failure']),
          v.description('The status of the order.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.string(),
          v.description('An ISO 8901 datetime string for when the number order was updated.'),
          v.metadata({ examples: ['2018-01-01T00:00:00.000000Z'], readOnly: true }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: NumberOrderWithPhoneNumbersSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
