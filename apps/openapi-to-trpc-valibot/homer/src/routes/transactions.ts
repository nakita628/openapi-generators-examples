import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CallListResponseSchema,
  MessageListResponseSchema,
  QosResponseSchema,
  SearchObjectSchema,
  TransactionSessionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      v.partial(
        v.object({
          from: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          to: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'page[cursor]': v.string(),
          sort: v.string(),
          'filter[transaction_id]': v.string(),
          'filter[src_ip]': v.string(),
          'filter[dst_ip]': v.string(),
          'filter[protocol]': v.pipe(v.number(), v.integer()),
          'filter[method]': v.string(),
        }),
      ),
    )
    .output(CallListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsSearch: t.procedure
    .input(SearchObjectSchema)
    .output(CallListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsMessages: t.procedure
    .input(TransactionSessionRequestSchema)
    .output(MessageListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionsQos: t.procedure
    .input(TransactionSessionRequestSchema)
    .output(QosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
