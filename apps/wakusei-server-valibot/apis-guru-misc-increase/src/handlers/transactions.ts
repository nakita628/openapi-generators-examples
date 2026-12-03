import { os } from '@orpc/server'
import * as v from 'valibot'
import { TransactionListSchema, TransactionSchema } from '../components'

export const getTransactions = os
  .route({
    method: 'GET',
    path: '/transactions',
    summary: 'List Transactions',
    successDescription: 'Transaction List',
  })
  .input(
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
      ),
      account_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter Transactions for those belonging to the specified Account.'),
        ),
      ),
      'created_at.after': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          ),
        ),
      ),
      'created_at.before': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          ),
        ),
      ),
      'created_at.on_or_after': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          ),
        ),
      ),
      'created_at.on_or_before': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          ),
        ),
      ),
      'category.in': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'account_transfer_intention',
                'ach_check_conversion_return',
                'ach_check_conversion',
                'ach_transfer_intention',
                'ach_transfer_rejection',
                'ach_transfer_return',
                'card_dispute_acceptance',
                'card_refund',
                'card_settlement',
                'check_deposit_acceptance',
                'check_deposit_return',
                'check_transfer_intention',
                'check_transfer_return',
                'check_transfer_rejection',
                'check_transfer_stop_payment_request',
                'dispute_resolution',
                'empyreal_cash_deposit',
                'inbound_ach_transfer',
                'inbound_ach_transfer_return_intention',
                'inbound_check',
                'inbound_international_ach_transfer',
                'inbound_real_time_payments_transfer_confirmation',
                'inbound_wire_drawdown_payment_reversal',
                'inbound_wire_drawdown_payment',
                'inbound_wire_reversal',
                'inbound_wire_transfer',
                'interest_payment',
                'internal_general_ledger_transaction',
                'internal_source',
                'card_route_refund',
                'card_route_settlement',
                'real_time_payments_transfer_acknowledgement',
                'sample_funds',
                'wire_drawdown_payment_intention',
                'wire_drawdown_payment_rejection',
                'wire_transfer_intention',
                'wire_transfer_rejection',
                'other',
              ]),
            ),
          ),
          v.description(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
        ),
      ),
      route_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter Transactions for those belonging to the specified route.'),
        ),
      ),
    }),
  )
  .output(TransactionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsTransactionId = os
  .route({
    method: 'GET',
    path: '/transactions/{transaction_id}',
    summary: 'Retrieve a Transaction',
    successDescription: 'Transaction',
  })
  .input(
    v.object({
      transaction_id: v.pipe(
        v.string(),
        v.description('The identifier of the Transaction to retrieve.'),
      ),
    }),
  )
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
