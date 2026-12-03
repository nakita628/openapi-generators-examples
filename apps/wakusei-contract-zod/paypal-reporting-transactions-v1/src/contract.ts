import { oc } from '@orpc/contract'
import * as z from 'zod'
import { BalancesResponseSchema, SearchResponseSchema } from './components'

export const contract = {
  getV1ReportingTransactions: oc
    .route({
      method: 'GET',
      path: '/v1/reporting/transactions',
      tags: ['transactions'],
      summary: 'List transactions',
      description:
        'Lists transactions. Specify one or more query parameters to filter the transaction that appear in the response.<blockquote><strong>Notes:</strong> <ul><li>If you specify one or more optional query parameters, the <code>ending_balance</code> response field is empty.</li><li>It takes a maximum of three hours for executed transactions to appear in the list transactions call.</li><li>This call lists transaction for the previous three years.</li></ul></blockquote>',
      successDescription:
        'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists transactions .',
    })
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
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2147483647),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(SearchResponseSchema),
  getV1ReportingBalances: oc
    .route({
      method: 'GET',
      path: '/v1/reporting/balances',
      tags: ['balances'],
      summary: 'List all balances',
      description:
        'List all balances. Specify date time to list balances for that time that appear in the response.<blockquote><strong>Notes:</strong> <ul><li>It takes a maximum of three hours for balances to appear in the list balances call.</li><li>This call lists balances upto the previous three years.</li></ul></blockquote>',
      successDescription:
        'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists balances .',
    })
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
    .output(BalancesResponseSchema),
}
