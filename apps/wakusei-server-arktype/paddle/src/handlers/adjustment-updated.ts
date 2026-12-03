import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAdjustmentUpdated = os
  .route({
    method: 'POST',
    path: '/adjustment.updated',
    tags: ['Adjustments'],
    summary: 'adjustment.updated',
    description:
      'Occurs when an adjustment is updated.\n\nThis only occurs for `refund` adjustments, which must be approved by Paddle and are created as `pending_approval`\ninitially. On review, they move to `approved` or `rejected` and `adjustment.updated` occurs.',
    successDescription:
      "Respond with an HTTP 200 status code within 5 seconds to let Paddle know that you successfully received the message.\n\nIf your server sends another kind of status code or doesn't respond, Paddle automatically retries using an exponential backoff schedule.",
  })
  .input(
    type({
      event_id: type('string')
        .and(/^evt_[a-z\d]{26}$/)
        .describe('Unique Paddle ID for this event, prefixed with `evt_`.'),
      event_type: type
        .enumerated(
          'address.created',
          'address.imported',
          'address.updated',
          'adjustment.created',
          'adjustment.updated',
          'api_key.created',
          'api_key.expired',
          'api_key.expiring',
          'api_key.revoked',
          'api_key.updated',
          'api_key_exposure.created',
          'business.created',
          'business.imported',
          'business.updated',
          'client_token.created',
          'client_token.revoked',
          'client_token.updated',
          'customer.created',
          'customer.imported',
          'customer.updated',
          'discount.created',
          'discount.imported',
          'discount.updated',
          'discount_group.created',
          'discount_group.updated',
          'payment_method.saved',
          'payment_method.deleted',
          'payout.created',
          'payout.paid',
          'price.created',
          'price.imported',
          'price.updated',
          'product.created',
          'product.imported',
          'product.updated',
          'report.created',
          'report.updated',
          'subscription.activated',
          'subscription.canceled',
          'subscription.created',
          'subscription.imported',
          'subscription.past_due',
          'subscription.paused',
          'subscription.resumed',
          'subscription.trialing',
          'subscription.updated',
          'transaction.billed',
          'transaction.canceled',
          'transaction.completed',
          'transaction.created',
          'transaction.paid',
          'transaction.past_due',
          'transaction.payment_failed',
          'transaction.ready',
          'transaction.revised',
          'transaction.updated',
        )
        .describe('Type of event sent by Paddle, in the format `entity.event_type`.'),
      occurred_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('RFC 3339 datetime string of when this event occurred.'),
      notification_id: type('string')
        .and(/^ntf_[a-z\d]{26}$/)
        .describe('Unique Paddle ID for this notification, prefixed with `ntf_`.'),
      data: type({
        id: type('string')
          .and(/^adj_[a-z\d]{26}$/)
          .describe('Reference for the adjustment'),
        action: type(
          "'credit' | 'refund' | 'chargeback' | 'chargeback_reverse' | 'chargeback_warning' | 'chargeback_warning_reverse' | 'credit_reverse'",
        ).describe('How this adjustment impacts the related transaction.'),
        type: type(
          type("'full' | 'partial'").describe(
            'Type of adjustment. Use `full` to adjust the grand total for the related transaction. Include an `items` array when creating a `partial` adjustment. If omitted, defaults to `partial`.',
          ),
        )
          .or('null')
          .describe(
            'Type of adjustment. Use `full` to adjust the grand total for the related transaction. Include an `items` array when creating a `partial` adjustment. If omitted, defaults to `partial`.',
          ),
        transaction_id: type('string')
          .and(/^txn_[a-z\d]{26}$/)
          .describe('ID of the Transaction that this adjustment belongs to'),
        subscription_id: type(
          type('string')
            .and(/^sub_[a-z\d]{26}$/)
            .describe('Unique Paddle ID for this subscription entity, prefixed with `sub_`.'),
        )
          .or('null')
          .describe('ID of the Subscription that this adjustment belongs to'),
        customer_id: type('string')
          .and(/^ctm_[a-z\d]{26}$/)
          .describe('ID of the Customer that this Transaction is for'),
        reason: type('string').describe('Some context on why the adjustment is being performed'),
        credit_applied_to_balance: type('boolean | null').describe(
          "When the Transaction collection mode is manual and the status is billed, this field is false. If it is true, it indicates that credits have been applied to the customer's balance. Otherwise, the adjustment is used to decrease the total amount of a billed invoice Transaction.",
        ),
        currency_code: type
          .enumerated(
            'USD',
            'EUR',
            'GBP',
            'JPY',
            'AUD',
            'CAD',
            'CHF',
            'HKD',
            'SGD',
            'SEK',
            'ARS',
            'BRL',
            'CLP',
            'CNY',
            'COP',
            'CZK',
            'DKK',
            'HUF',
            'ILS',
            'INR',
            'KRW',
            'MXN',
            'NOK',
            'NZD',
            'PEN',
            'PLN',
            'RUB',
            'THB',
            'TRY',
            'TWD',
            'UAH',
            'VND',
            'ZAR',
          )
          .describe('Supported three-letter ISO 4217 currency code.'),
        status: type("'pending_approval' | 'approved' | 'rejected' | 'reversed'").describe(
          'Status for an adjustment. Pending approval is read-only and cannot be set. Approved and Rejected are both final states for an adjustment.',
        ),
        items: type(
          type({
            id: type('string')
              .and(/^adjitm_[a-z\d]{26}$/)
              .describe('Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.'),
            item_id: type('string')
              .and(/^txnitm_[a-z\d]{26}$/)
              .describe(
                'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
              ),
            type: type("'full' | 'partial' | 'tax' | 'proration'").describe(
              'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
            ),
            amount: type('string | null').describe(
              'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
            ),
            proration: type(
              type({
                rate: type('string').describe('Rate used to calculate proration.'),
                billing_period: type({
                  starts_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('RFC 3339 datetime string of when this period starts.'),
                  ends_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('RFC 3339 datetime string of when this period ends.'),
                }).describe('Billing period that proration is based on.'),
              }).describe(
                'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
              ),
            )
              .or('null')
              .describe('How proration was calculated for this adjustment item.'),
            totals: type({
              subtotal: type('string').describe('Amount multiplied by quantity.'),
              tax: type('string').describe('Total tax on the subtotal.'),
              total: type('string').describe('Total after tax.'),
            }).describe('Breakdown of the total for an adjustment item.'),
          }),
        ).array(),
        totals: type({
          subtotal: type('string').describe(
            'Total before tax. For tax adjustments, the value is 0.',
          ),
          tax: type('string').describe('Total tax on the subtotal.'),
          total: type('string').describe('Total after tax.'),
          fee: type('string').describe('Total fee taken by Paddle for this adjustment.'),
          'retained_fee?': type('string').describe('Paddle fees retained for this adjustment.'),
          earnings: type('string').describe(
            'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.',
          ),
          currency_code: type
            .enumerated(
              'USD',
              'EUR',
              'GBP',
              'JPY',
              'AUD',
              'CAD',
              'CHF',
              'HKD',
              'SGD',
              'SEK',
              'ARS',
              'BRL',
              'CLP',
              'CNY',
              'COP',
              'CZK',
              'DKK',
              'HUF',
              'ILS',
              'INR',
              'KRW',
              'MXN',
              'NOK',
              'NZD',
              'PEN',
              'PLN',
              'RUB',
              'THB',
              'TRY',
              'TWD',
              'UAH',
              'VND',
              'ZAR',
            )
            .describe('Three-letter ISO 4217 currency code used for this adjustment.'),
        }).describe('Breakdown of the total for an adjustment.'),
        payout_totals: type(
          type({
            subtotal: type('string').describe('Adjustment total before tax and fees.'),
            tax: type('string').describe('Total tax on the adjustment subtotal.'),
            total: type('string').describe('Adjustment total after tax.'),
            fee: type('string').describe('Adjusted Paddle fee.'),
            retained_fee: type('string').describe('Paddle fees retained for this adjustment.'),
            'chargeback_fee?': type({
              amount: type('string').describe('Chargeback fee converted into the payout currency.'),
              original: type(
                type({
                  amount: type('string').describe(
                    'Fee amount for this chargeback in the original currency.',
                  ),
                  currency_code: type("'AUD' | 'CAD' | 'EUR' | 'GBP' | 'USD'").describe(
                    'Three-letter ISO 4217 currency code for the original chargeback fee.',
                  ),
                }),
              )
                .or('null')
                .describe(
                  'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
                ),
            }).describe(
              'Chargeback fees incurred for this adjustment. Only returned when the adjustment `action` is `chargeback` or `chargeback_warning`.',
            ),
            earnings: type('string').describe(
              'Adjusted payout earnings. This is the adjustment total plus adjusted fees.',
            ),
            currency_code: type(
              "'AUD' | 'CAD' | 'CHF' | 'CNY' | 'CZK' | 'DKK' | 'EUR' | 'GBP' | 'HUF' | 'PLN' | 'SEK' | 'USD' | 'ZAR'",
            ).describe(
              'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
            ),
          }).describe('Breakdown of how this adjustment affects your payout balance.'),
        ).or('null'),
        tax_rates_used: type(
          type(
            type({
              tax_rate: type('string').describe('Rate used to calculate tax for this adjustment.'),
              totals: type({
                subtotal: type('string').describe(
                  'Total before tax. For tax adjustments, the value is 0.',
                ),
                tax: type('string').describe('Total tax on the subtotal.'),
                total: type('string').describe('Total after tax.'),
              }).describe('Calculated totals for the tax applied to this adjustment.'),
            }).describe('List of tax rates applied for this adjustment.'),
          ).array(),
        ).or('null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Timestamp following the RFC 3339 standard. This is set by the system, and cannot be changed via the API.',
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Timestamp following the RFC 3339 standard. This is set by the system, and cannot be changed via the API.',
        ),
      }).describe('New or changed entity.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
