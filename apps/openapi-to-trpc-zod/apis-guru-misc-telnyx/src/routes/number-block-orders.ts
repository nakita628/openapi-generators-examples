import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateNumberBlockOrderRequestSchema,
  NumberBlockOrderSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const numberBlockOrdersRouter = t.router({
  getNumberBlockOrders: t.procedure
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
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(NumberBlockOrderSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberBlockOrders: t.procedure
    .input(CreateNumberBlockOrderRequestSchema)
    .output(z.object({ data: NumberBlockOrderSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberBlockOrdersNumberBlockOrderId: t.procedure
    .input(z.object({ number_block_order_id: z.string() }))
    .output(z.object({ data: NumberBlockOrderSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
