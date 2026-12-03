import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      event_id: z
        .string()
        .regex(/^evt_[a-z\d]{26}$/)
        .meta({
          description: 'Unique Paddle ID for this event, prefixed with `evt_`.',
          examples: ['evt_01gks14ge726w50ch2tmaw2a1x'],
        }),
      event_type: z
        .enum([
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
        ])
        .meta({ description: 'Type of event sent by Paddle, in the format `entity.event_type`.' }),
      occurred_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'RFC 3339 datetime string of when this event occurred.',
          examples: ['2024-10-12T07:20:50.52Z'],
        }),
      notification_id: z
        .string()
        .regex(/^ntf_[a-z\d]{26}$/)
        .meta({
          description: 'Unique Paddle ID for this notification, prefixed with `ntf_`.',
          examples: ['ntf_01ghbkd0frb9k95cnhwd1bxpvk'],
        }),
      data: z
        .object({
          id: z
            .string()
            .regex(/^adj_[a-z\d]{26}$/)
            .meta({
              description: 'Reference for the adjustment',
              examples: ['adj_01ghvjt9dbpnndeqjve8cktgqs'],
            }),
          action: z
            .enum([
              'credit',
              'refund',
              'chargeback',
              'chargeback_reverse',
              'chargeback_warning',
              'chargeback_warning_reverse',
              'credit_reverse',
            ])
            .meta({ description: 'How this adjustment impacts the related transaction.' }),
          type: z
            .union([
              z
                .enum(['full', 'partial'])
                .meta({
                  description:
                    'Type of adjustment. Use `full` to adjust the grand total for the related transaction. Include an `items` array when creating a `partial` adjustment. If omitted, defaults to `partial`.',
                  examples: ['partial'],
                }),
              z.null(),
            ])
            .meta({
              description:
                'Type of adjustment. Use `full` to adjust the grand total for the related transaction. Include an `items` array when creating a `partial` adjustment. If omitted, defaults to `partial`.',
            }),
          transaction_id: z
            .string()
            .regex(/^txn_[a-z\d]{26}$/)
            .meta({
              description: 'ID of the Transaction that this adjustment belongs to',
              examples: ['txn_01ghvjq8hbjyf4cyfkqxa676pq'],
            }),
          subscription_id: z
            .union([
              z
                .string()
                .regex(/^sub_[a-z\d]{26}$/)
                .meta({
                  description:
                    'Unique Paddle ID for this subscription entity, prefixed with `sub_`.',
                  examples: ['sub_01h04vsc0qhwtsbsxh3422wjs4'],
                }),
              z.null(),
            ])
            .meta({
              description: 'ID of the Subscription that this adjustment belongs to',
              examples: ['sub_01ghbmdabe7ra1v26qjpehd191'],
            }),
          customer_id: z
            .string()
            .regex(/^ctm_[a-z\d]{26}$/)
            .meta({
              description: 'ID of the Customer that this Transaction is for',
              examples: ['ctm_01ghbm8g2qxsjp07p5ywsy61cs'],
            }),
          reason: z
            .string()
            .meta({ description: 'Some context on why the adjustment is being performed' }),
          credit_applied_to_balance: z
            .union([z.boolean(), z.null()])
            .meta({
              description:
                "When the Transaction collection mode is manual and the status is billed, this field is false. If it is true, it indicates that credits have been applied to the customer's balance. Otherwise, the adjustment is used to decrease the total amount of a billed invoice Transaction.",
            }),
          currency_code: z
            .enum([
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
            ])
            .meta({ description: 'Supported three-letter ISO 4217 currency code.' }),
          status: z
            .enum(['pending_approval', 'approved', 'rejected', 'reversed'])
            .meta({
              description:
                'Status for an adjustment. Pending approval is read-only and cannot be set. Approved and Rejected are both final states for an adjustment.',
            }),
          items: z.array(
            z.object({
              id: z
                .string()
                .regex(/^adjitm_[a-z\d]{26}$/)
                .meta({
                  description:
                    'Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.',
                  examples: ['adjitm_01gw4rs4kex0prncwfne87ft8x'],
                }),
              item_id: z
                .string()
                .regex(/^txnitm_[a-z\d]{26}$/)
                .meta({
                  description:
                    'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
                  examples: ['txnitm_01gm302t81w94gyjpjpqypkzkf'],
                }),
              type: z
                .enum(['full', 'partial', 'tax', 'proration'])
                .meta({
                  description:
                    'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
                  examples: ['full'],
                }),
              amount: z
                .union([z.string(), z.null()])
                .meta({
                  description:
                    'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
                }),
              proration: z
                .union([
                  z
                    .object({
                      rate: z.string().meta({ description: 'Rate used to calculate proration.' }),
                      billing_period: z
                        .object({
                          starts_at: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description: 'RFC 3339 datetime string of when this period starts.',
                              examples: ['2024-10-12T07:20:50.52Z'],
                            }),
                          ends_at: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description: 'RFC 3339 datetime string of when this period ends.',
                              examples: ['2024-10-12T07:20:50.52Z'],
                            }),
                        })
                        .meta({ description: 'Billing period that proration is based on.' }),
                    })
                    .meta({
                      description:
                        'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
                    }),
                  z.null(),
                ])
                .meta({ description: 'How proration was calculated for this adjustment item.' }),
              totals: z
                .object({
                  subtotal: z
                    .string()
                    .meta({ description: 'Amount multiplied by quantity.', examples: ['15000'] }),
                  tax: z
                    .string()
                    .meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
                  total: z.string().meta({ description: 'Total after tax.', examples: ['16500'] }),
                })
                .meta({ description: 'Breakdown of the total for an adjustment item.' }),
            }),
          ),
          totals: z
            .object({
              subtotal: z
                .string()
                .meta({
                  description: 'Total before tax. For tax adjustments, the value is 0.',
                  examples: ['15000'],
                }),
              tax: z
                .string()
                .meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
              total: z.string().meta({ description: 'Total after tax.', examples: ['16500'] }),
              fee: z
                .string()
                .meta({
                  description: 'Total fee taken by Paddle for this adjustment.',
                  examples: ['300'],
                }),
              retained_fee: z
                .string()
                .meta({
                  description: 'Paddle fees retained for this adjustment.',
                  examples: ['300'],
                })
                .exactOptional(),
              earnings: z
                .string()
                .meta({
                  description:
                    'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.',
                  examples: ['14700'],
                }),
              currency_code: z
                .enum([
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
                ])
                .meta({
                  description: 'Three-letter ISO 4217 currency code used for this adjustment.',
                  examples: ['USD'],
                }),
            })
            .meta({ description: 'Breakdown of the total for an adjustment.' }),
          payout_totals: z.union([
            z
              .object({
                subtotal: z
                  .string()
                  .meta({
                    description: 'Adjustment total before tax and fees.',
                    examples: ['15000'],
                  }),
                tax: z
                  .string()
                  .meta({
                    description: 'Total tax on the adjustment subtotal.',
                    examples: ['1500'],
                  }),
                total: z
                  .string()
                  .meta({ description: 'Adjustment total after tax.', examples: ['16500'] }),
                fee: z.string().meta({ description: 'Adjusted Paddle fee.', examples: ['300'] }),
                retained_fee: z
                  .string()
                  .meta({
                    description: 'Paddle fees retained for this adjustment.',
                    examples: ['300'],
                  }),
                chargeback_fee: z
                  .object({
                    amount: z
                      .string()
                      .meta({
                        description: 'Chargeback fee converted into the payout currency.',
                        examples: ['1680'],
                      }),
                    original: z
                      .union([
                        z.object({
                          amount: z
                            .string()
                            .meta({
                              description:
                                'Fee amount for this chargeback in the original currency.',
                              examples: ['1500'],
                            }),
                          currency_code: z
                            .enum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'])
                            .meta({
                              description:
                                'Three-letter ISO 4217 currency code for the original chargeback fee.',
                              examples: ['USD'],
                            }),
                        }),
                        z.null(),
                      ])
                      .meta({
                        description:
                          'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
                      }),
                  })
                  .meta({
                    description:
                      'Chargeback fees incurred for this adjustment. Only returned when the adjustment `action` is `chargeback` or `chargeback_warning`.',
                  })
                  .exactOptional(),
                earnings: z
                  .string()
                  .meta({
                    description:
                      'Adjusted payout earnings. This is the adjustment total plus adjusted fees.',
                    examples: ['15120'],
                  }),
                currency_code: z
                  .enum([
                    'AUD',
                    'CAD',
                    'CHF',
                    'CNY',
                    'CZK',
                    'DKK',
                    'EUR',
                    'GBP',
                    'HUF',
                    'PLN',
                    'SEK',
                    'USD',
                    'ZAR',
                  ])
                  .meta({
                    description:
                      'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
                  }),
              })
              .meta({
                description: 'Breakdown of how this adjustment affects your payout balance.',
              }),
            z.null(),
          ]),
          tax_rates_used: z.union([
            z.array(
              z
                .object({
                  tax_rate: z
                    .string()
                    .meta({
                      description: 'Rate used to calculate tax for this adjustment.',
                      examples: ['0.2'],
                    }),
                  totals: z
                    .object({
                      subtotal: z
                        .string()
                        .meta({
                          description: 'Total before tax. For tax adjustments, the value is 0.',
                          examples: ['15000'],
                        }),
                      tax: z
                        .string()
                        .meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
                      total: z
                        .string()
                        .meta({ description: 'Total after tax.', examples: ['16500'] }),
                    })
                    .meta({
                      description: 'Calculated totals for the tax applied to this adjustment.',
                    }),
                })
                .meta({ description: 'List of tax rates applied for this adjustment.' }),
            ),
            z.null(),
          ]),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Timestamp following the RFC 3339 standard. This is set by the system, and cannot be changed via the API.',
              examples: ['2019-10-12T07:20:50.52Z'],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'Timestamp following the RFC 3339 standard. This is set by the system, and cannot be changed via the API.',
              examples: ['2019-10-12T07:20:50.52Z'],
            }),
        })
        .meta({ description: 'New or changed entity.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
