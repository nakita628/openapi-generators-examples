import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        'filter[status]': z.string().exactOptional(),
        'filter[created_at][gt]': z.string().exactOptional(),
        'filter[created_at][lt]': z.string().exactOptional(),
        'filter[phone_numbers_count]': z.string().exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'filter[requirements_met]': z.boolean().exactOptional(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NumberOrderSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberOrders: t.procedure
    .input(CreateNumberOrderRequestSchema)
    .output(z.object({ data: NumberOrderWithPhoneNumbersSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberOrdersNumberOrderId: t.procedure
    .input(z.object({ number_order_id: z.string() }))
    .output(z.object({ data: NumberOrderWithPhoneNumbersSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNumberOrdersNumberOrderId: t.procedure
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
            description:
              'True if all requirements are met for every phone number, false otherwise.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
