import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateNumberOrderRequestSchema,
  NumberOrderSchema,
  NumberOrderWithPhoneNumbersSchema,
  PaginationMetaSchema,
  PhoneNumberSchema,
} from '../components'

const t = initTRPC.create()

export const numberOrdersRouter = t.router({
  getNumberOrders: t.procedure
    .input(
      v.object({
        'filter[status]': v.optional(v.string()),
        'filter[created_at][gt]': v.optional(v.string()),
        'filter[created_at][lt]': v.optional(v.string()),
        'filter[phone_numbers_count]': v.optional(v.string()),
        'filter[customer_reference]': v.optional(v.string()),
        'filter[requirements_met]': v.optional(v.boolean()),
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(NumberOrderSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberOrders: t.procedure
    .input(CreateNumberOrderRequestSchema)
    .output(v.partial(v.object({ data: NumberOrderWithPhoneNumbersSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberOrdersNumberOrderId: t.procedure
    .input(v.object({ number_order_id: v.string() }))
    .output(v.partial(v.object({ data: NumberOrderWithPhoneNumbersSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNumberOrdersNumberOrderId: t.procedure
    .input(
      v.object({
        number_order_id: v.string(),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An ISO 8901 datetime string denoting when the number order was created.',
            ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
