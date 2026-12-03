import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrderSchema } from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrders: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(100n))
          .default(50n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        secondarySortByModifiedAt: z.boolean().default(false).exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersStatus: t.procedure.input(OrderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrdersStatusBatch: t.procedure
    .input(
      z.object({
        historical: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
            examples: [true],
          })
          .exactOptional(),
        notifyUrl: z
          .string()
          .meta({
            description: 'Webhook URL to receive the status of the batch request',
            examples: ['https://en.wikipedia.org/wiki/Webhook'],
          })
          .exactOptional(),
        orders: z.array(OrderSchema).meta({ description: 'array of order objects' }),
      }),
    )
    .output(
      z.object({
        batchId: z.number().meta({ description: 'Batch ID of the request', examples: ['1'] }),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of orders', examples: [17655] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
