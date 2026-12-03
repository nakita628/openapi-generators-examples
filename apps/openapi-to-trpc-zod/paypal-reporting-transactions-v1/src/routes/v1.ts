import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BalancesResponseSchema, SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ReportingTransactions: t.procedure
    .input(
      z.object({
        transaction_id: z.string().min(17).max(19).exactOptional(),
        transaction_type: z.string().exactOptional(),
        transaction_status: z.string().exactOptional(),
        transaction_amount: z.string().exactOptional(),
        transaction_currency: z.string().exactOptional(),
        start_date: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64),
        end_date: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64),
        payment_instrument_type: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        terminal_id: z.string().exactOptional(),
        fields: z.string().default('transaction_info').exactOptional(),
        balance_affecting_records_only: z.string().default('Y').exactOptional(),
        page_size: z.int().min(1).max(500).default(100).exactOptional(),
        page: z.int().min(1).max(2147483647).default(1).exactOptional(),
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingBalances: t.procedure
    .input(
      z.object({
        as_of_time: z
          .string()
          .regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .min(20)
          .max(64)
          .exactOptional(),
        currency_code: z.string().length(3).exactOptional(),
      }),
    )
    .output(BalancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
