import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'transaction_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
          .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters')),
        'transaction_type?': type('string'),
        'transaction_status?': type('string'),
        'transaction_amount?': type('string'),
        'transaction_currency?': type('string'),
        start_date: type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        end_date: type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'payment_instrument_type?': type('string'),
        'store_id?': type('string'),
        'terminal_id?': type('string'),
        'fields?': type('string'),
        'balance_affecting_records_only?': type('string'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2147483647'),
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
      type({
        'as_of_time?': type('string')
          .and(
            /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'currency_code?': type('string').narrow(
          (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
        ),
      }),
    )
    .output(BalancesResponseSchema),
}
