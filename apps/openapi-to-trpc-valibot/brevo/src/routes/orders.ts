import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OrderSchema } from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrders: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(100n),
          ),
          50n,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        secondarySortByModifiedAt: v.optional(v.boolean(), false),
        modifiedSince: v.optional(v.string()),
        createdSince: v.optional(v.string()),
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
      v.object({
        historical: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Defines whether you want your orders to be considered as live data or as historical data (import of past data, synchronising data). True: orders will not trigger any automation workflows. False: orders will trigger workflows as usual.',
          ),
          v.metadata({ examples: [true] }),
        ),
        notifyUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('Webhook URL to receive the status of the batch request'),
            v.metadata({ examples: ['https://en.wikipedia.org/wiki/Webhook'] }),
          ),
        ),
        orders: v.pipe(v.array(OrderSchema), v.description('array of order objects')),
      }),
    )
    .output(
      v.object({
        batchId: v.pipe(
          v.number(),
          v.description('Batch ID of the request'),
          v.metadata({ examples: ['1'] }),
        ),
        count: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Number of orders'),
            v.metadata({ examples: [17655] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
