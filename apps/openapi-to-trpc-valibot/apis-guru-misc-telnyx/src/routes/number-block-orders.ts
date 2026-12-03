import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateNumberBlockOrderRequestSchema,
  NumberBlockOrderSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const numberBlockOrdersRouter = t.router({
  getNumberBlockOrders: t.procedure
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
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(NumberBlockOrderSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberBlockOrders: t.procedure
    .input(CreateNumberBlockOrderRequestSchema)
    .output(v.partial(v.object({ data: NumberBlockOrderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberBlockOrdersNumberBlockOrderId: t.procedure
    .input(v.object({ number_block_order_id: v.string() }))
    .output(v.partial(v.object({ data: NumberBlockOrderSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
