import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      event_id: v.pipe(
        v.pipe(v.string(), v.regex(/^evt_[a-z\d]{26}$/)),
        v.description('Unique Paddle ID for this event, prefixed with `evt_`.'),
        v.metadata({ examples: ['evt_01gks14ge726w50ch2tmaw2a1x'] }),
      ),
      event_type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Type of event sent by Paddle, in the format `entity.event_type`.'),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('RFC 3339 datetime string of when this event occurred.'),
        v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
      ),
      notification_id: v.pipe(
        v.pipe(v.string(), v.regex(/^ntf_[a-z\d]{26}$/)),
        v.description('Unique Paddle ID for this notification, prefixed with `ntf_`.'),
        v.metadata({ examples: ['ntf_01ghbkd0frb9k95cnhwd1bxpvk'] }),
      ),
      data: v.pipe(
        v.object({
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^adj_[a-z\d]{26}$/)),
            v.description('Reference for the adjustment'),
            v.metadata({ examples: ['adj_01ghvjt9dbpnndeqjve8cktgqs'] }),
          ),
          action: v.pipe(
            v.picklist([
              'credit',
              'refund',
              'chargeback',
              'chargeback_reverse',
              'chargeback_warning',
              'chargeback_warning_reverse',
              'credit_reverse',
            ]),
            v.description('How this adjustment impacts the related transaction.'),
          ),
          type: v.pipe(
            v.union([
              v.pipe(
                v.picklist(['full', 'partial']),
                v.description(
                  'Type of adjustment. Use `full` to adjust the grand total for the related transaction. Include an `items` array when creating a `partial` adjustment. If omitted, defaults to `partial`.',
                ),
                v.metadata({ examples: ['partial'] }),
              ),
              v.null(),
            ]),
            v.description(
              'Type of adjustment. Use `full` to adjust the grand total for the related transaction. Include an `items` array when creating a `partial` adjustment. If omitted, defaults to `partial`.',
            ),
          ),
          transaction_id: v.pipe(
            v.pipe(v.string(), v.regex(/^txn_[a-z\d]{26}$/)),
            v.description('ID of the Transaction that this adjustment belongs to'),
            v.metadata({ examples: ['txn_01ghvjq8hbjyf4cyfkqxa676pq'] }),
          ),
          subscription_id: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.regex(/^sub_[a-z\d]{26}$/)),
                v.description(
                  'Unique Paddle ID for this subscription entity, prefixed with `sub_`.',
                ),
                v.metadata({ examples: ['sub_01h04vsc0qhwtsbsxh3422wjs4'] }),
              ),
              v.null(),
            ]),
            v.description('ID of the Subscription that this adjustment belongs to'),
            v.metadata({ examples: ['sub_01ghbmdabe7ra1v26qjpehd191'] }),
          ),
          customer_id: v.pipe(
            v.pipe(v.string(), v.regex(/^ctm_[a-z\d]{26}$/)),
            v.description('ID of the Customer that this Transaction is for'),
            v.metadata({ examples: ['ctm_01ghbm8g2qxsjp07p5ywsy61cs'] }),
          ),
          reason: v.pipe(
            v.string(),
            v.description('Some context on why the adjustment is being performed'),
          ),
          credit_applied_to_balance: v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              "When the Transaction collection mode is manual and the status is billed, this field is false. If it is true, it indicates that credits have been applied to the customer's balance. Otherwise, the adjustment is used to decrease the total amount of a billed invoice Transaction.",
            ),
          ),
          currency_code: v.pipe(
            v.picklist([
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
            ]),
            v.description('Supported three-letter ISO 4217 currency code.'),
          ),
          status: v.pipe(
            v.picklist(['pending_approval', 'approved', 'rejected', 'reversed']),
            v.description(
              'Status for an adjustment. Pending approval is read-only and cannot be set. Approved and Rejected are both final states for an adjustment.',
            ),
          ),
          items: v.array(
            v.object({
              id: v.pipe(
                v.pipe(v.string(), v.regex(/^adjitm_[a-z\d]{26}$/)),
                v.description(
                  'Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.',
                ),
                v.metadata({ examples: ['adjitm_01gw4rs4kex0prncwfne87ft8x'] }),
              ),
              item_id: v.pipe(
                v.pipe(v.string(), v.regex(/^txnitm_[a-z\d]{26}$/)),
                v.description(
                  'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
                ),
                v.metadata({ examples: ['txnitm_01gm302t81w94gyjpjpqypkzkf'] }),
              ),
              type: v.pipe(
                v.picklist(['full', 'partial', 'tax', 'proration']),
                v.description(
                  'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
                ),
                v.metadata({ examples: ['full'] }),
              ),
              amount: v.pipe(
                v.union([v.string(), v.null()]),
                v.description(
                  'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
                ),
              ),
              proration: v.pipe(
                v.union([
                  v.pipe(
                    v.object({
                      rate: v.pipe(v.string(), v.description('Rate used to calculate proration.')),
                      billing_period: v.pipe(
                        v.object({
                          starts_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('RFC 3339 datetime string of when this period starts.'),
                            v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
                          ),
                          ends_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('RFC 3339 datetime string of when this period ends.'),
                            v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
                          ),
                        }),
                        v.description('Billing period that proration is based on.'),
                      ),
                    }),
                    v.description(
                      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
                    ),
                  ),
                  v.null(),
                ]),
                v.description('How proration was calculated for this adjustment item.'),
              ),
              totals: v.pipe(
                v.object({
                  subtotal: v.pipe(
                    v.string(),
                    v.description('Amount multiplied by quantity.'),
                    v.metadata({ examples: ['15000'] }),
                  ),
                  tax: v.pipe(
                    v.string(),
                    v.description('Total tax on the subtotal.'),
                    v.metadata({ examples: ['1500'] }),
                  ),
                  total: v.pipe(
                    v.string(),
                    v.description('Total after tax.'),
                    v.metadata({ examples: ['16500'] }),
                  ),
                }),
                v.description('Breakdown of the total for an adjustment item.'),
              ),
            }),
          ),
          totals: v.pipe(
            v.object({
              subtotal: v.pipe(
                v.string(),
                v.description('Total before tax. For tax adjustments, the value is 0.'),
                v.metadata({ examples: ['15000'] }),
              ),
              tax: v.pipe(
                v.string(),
                v.description('Total tax on the subtotal.'),
                v.metadata({ examples: ['1500'] }),
              ),
              total: v.pipe(
                v.string(),
                v.description('Total after tax.'),
                v.metadata({ examples: ['16500'] }),
              ),
              fee: v.pipe(
                v.string(),
                v.description('Total fee taken by Paddle for this adjustment.'),
                v.metadata({ examples: ['300'] }),
              ),
              retained_fee: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Paddle fees retained for this adjustment.'),
                  v.metadata({ examples: ['300'] }),
                ),
              ),
              earnings: v.pipe(
                v.string(),
                v.description(
                  'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.',
                ),
                v.metadata({ examples: ['14700'] }),
              ),
              currency_code: v.pipe(
                v.picklist([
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
                ]),
                v.description('Three-letter ISO 4217 currency code used for this adjustment.'),
                v.metadata({ examples: ['USD'] }),
              ),
            }),
            v.description('Breakdown of the total for an adjustment.'),
          ),
          payout_totals: v.union([
            v.pipe(
              v.object({
                subtotal: v.pipe(
                  v.string(),
                  v.description('Adjustment total before tax and fees.'),
                  v.metadata({ examples: ['15000'] }),
                ),
                tax: v.pipe(
                  v.string(),
                  v.description('Total tax on the adjustment subtotal.'),
                  v.metadata({ examples: ['1500'] }),
                ),
                total: v.pipe(
                  v.string(),
                  v.description('Adjustment total after tax.'),
                  v.metadata({ examples: ['16500'] }),
                ),
                fee: v.pipe(
                  v.string(),
                  v.description('Adjusted Paddle fee.'),
                  v.metadata({ examples: ['300'] }),
                ),
                retained_fee: v.pipe(
                  v.string(),
                  v.description('Paddle fees retained for this adjustment.'),
                  v.metadata({ examples: ['300'] }),
                ),
                chargeback_fee: v.optional(
                  v.pipe(
                    v.object({
                      amount: v.pipe(
                        v.string(),
                        v.description('Chargeback fee converted into the payout currency.'),
                        v.metadata({ examples: ['1680'] }),
                      ),
                      original: v.pipe(
                        v.union([
                          v.object({
                            amount: v.pipe(
                              v.string(),
                              v.description(
                                'Fee amount for this chargeback in the original currency.',
                              ),
                              v.metadata({ examples: ['1500'] }),
                            ),
                            currency_code: v.pipe(
                              v.picklist(['AUD', 'CAD', 'EUR', 'GBP', 'USD']),
                              v.description(
                                'Three-letter ISO 4217 currency code for the original chargeback fee.',
                              ),
                              v.metadata({ examples: ['USD'] }),
                            ),
                          }),
                          v.null(),
                        ]),
                        v.description(
                          'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
                        ),
                      ),
                    }),
                    v.description(
                      'Chargeback fees incurred for this adjustment. Only returned when the adjustment `action` is `chargeback` or `chargeback_warning`.',
                    ),
                  ),
                ),
                earnings: v.pipe(
                  v.string(),
                  v.description(
                    'Adjusted payout earnings. This is the adjustment total plus adjusted fees.',
                  ),
                  v.metadata({ examples: ['15120'] }),
                ),
                currency_code: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
                  ),
                ),
              }),
              v.description('Breakdown of how this adjustment affects your payout balance.'),
            ),
            v.null(),
          ]),
          tax_rates_used: v.union([
            v.array(
              v.pipe(
                v.object({
                  tax_rate: v.pipe(
                    v.string(),
                    v.description('Rate used to calculate tax for this adjustment.'),
                    v.metadata({ examples: ['0.2'] }),
                  ),
                  totals: v.pipe(
                    v.object({
                      subtotal: v.pipe(
                        v.string(),
                        v.description('Total before tax. For tax adjustments, the value is 0.'),
                        v.metadata({ examples: ['15000'] }),
                      ),
                      tax: v.pipe(
                        v.string(),
                        v.description('Total tax on the subtotal.'),
                        v.metadata({ examples: ['1500'] }),
                      ),
                      total: v.pipe(
                        v.string(),
                        v.description('Total after tax.'),
                        v.metadata({ examples: ['16500'] }),
                      ),
                    }),
                    v.description('Calculated totals for the tax applied to this adjustment.'),
                  ),
                }),
                v.description('List of tax rates applied for this adjustment.'),
              ),
            ),
            v.null(),
          ]),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Timestamp following the RFC 3339 standard. This is set by the system, and cannot be changed via the API.',
            ),
            v.metadata({ examples: ['2019-10-12T07:20:50.52Z'] }),
          ),
          updated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Timestamp following the RFC 3339 standard. This is set by the system, and cannot be changed via the API.',
            ),
            v.metadata({ examples: ['2019-10-12T07:20:50.52Z'] }),
          ),
        }),
        v.description('New or changed entity.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
