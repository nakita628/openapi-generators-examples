import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        transaction_id: v.optional(v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(19))),
        transaction_type: v.optional(v.string()),
        transaction_status: v.optional(v.string()),
        transaction_amount: v.optional(v.string()),
        transaction_currency: v.optional(v.string()),
        start_date: v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(64),
        ),
        end_date: v.pipe(
          v.string(),
          v.regex(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(64),
        ),
        payment_instrument_type: v.optional(v.string()),
        store_id: v.optional(v.string()),
        terminal_id: v.optional(v.string()),
        fields: v.optional(v.optional(v.string(), 'transaction_info')),
        balance_affecting_records_only: v.optional(v.optional(v.string(), 'Y')),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        as_of_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(64),
          ),
        ),
        currency_code: v.optional(v.pipe(v.string(), v.codePoints(3))),
      }),
    )
    .output(BalancesResponseSchema),
}
