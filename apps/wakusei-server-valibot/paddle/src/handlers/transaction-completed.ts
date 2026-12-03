import { os } from '@orpc/server'
import * as v from 'valibot'

export const postTransactionCompleted = os
  .route({
    method: 'POST',
    path: '/transaction.completed',
    tags: ['Transactions'],
    summary: 'transaction.completed',
    description:
      "Occurs when a transaction is completed. Its status field changes to `completed`.\n\nTransactions move to completed after they're `paid`. After a transaction is paid, Paddle starts completed transaction processing. This involves:\n\n* Logging details of the successful payment against `transaction.payments[]`.\n* Adding information about fees, earnings, and totals for payouts to the transaction entity.\n* For automatically-collected transactions, creating a subscription for any recurring items and adding the related `subscription_id` to the transaction entity.\n* For automatically-collected transactions, adding an `invoice_number` and `invoice_id` to the transaction entity.\n\n[`transaction.updated`](https://developer.paddle.com/webhooks/transactions/transaction-updated) occurs as Paddle updates a paid transaction.\n\nWhen all processing is completed, a transaction is marked as completed and `transaction.completed` occurs.",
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
            v.pipe(v.string(), v.regex(/^txn_[a-z\d]{26}$/)),
            v.description('Unique Paddle ID for this transaction entity, prefixed with `txn_`.'),
            v.metadata({ examples: ['txn_01h04vsbhqc62t8hmd4z3b578c'] }),
          ),
          status: v.pipe(
            v.picklist(['draft', 'ready', 'billed', 'paid', 'completed', 'canceled', 'past_due']),
            v.description(
              'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
            ),
          ),
          customer_id: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.regex(/^ctm_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this customer entity, prefixed with `ctm_`.'),
                v.metadata({ examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'] }),
              ),
              v.null(),
            ]),
            v.description(
              'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
            ),
          ),
          address_id: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.regex(/^add_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this address entity, prefixed with `add_`.'),
                v.metadata({ examples: ['add_01gm302t81w94gyjpjpqypkzkf'] }),
              ),
              v.null(),
            ]),
            v.description(
              'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
            ),
          ),
          business_id: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.regex(/^biz_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this business entity, prefixed with `biz_`.'),
                v.metadata({ examples: ['biz_01grrebrzaee2qj2fqqhmcyzaj'] }),
              ),
              v.null(),
            ]),
            v.description(
              'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
            ),
          ),
          custom_data: v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.partial(v.looseObject({})),
                  v.check((input) =>
                    Object.values(input).every((value) => v.safeParse(v.any(), value).success),
                  ),
                ),
                v.description('Your own structured key-value data.'),
                v.metadata({ examples: [{ customer_reference_id: 'abcd1234' }] }),
              ),
              v.null(),
            ]),
            v.description('Your own structured key-value data.'),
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
            v.description(
              'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
            ),
          ),
          origin: v.pipe(
            v.picklist([
              'api',
              'subscription_charge',
              'subscription_payment_method_change',
              'subscription_recurring',
              'subscription_update',
              'web',
            ]),
            v.description('Describes how this transaction was created.'),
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
            v.description(
              'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
            ),
          ),
          invoice_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
            ),
            v.metadata({ examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'], deprecated: true }),
          ),
          invoice_number: v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
            ),
            v.metadata({ examples: ['123-45678'] }),
          ),
          collection_mode: v.pipe(
            v.picklist(['automatic', 'manual']),
            v.description(
              'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
            ),
          ),
          discount_id: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.regex(/^dsc_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this discount, prefixed with `dsc_`.'),
                v.metadata({ examples: ['dsc_01gv5kpg05xp104ek2fmgjwttf'] }),
              ),
              v.null(),
            ]),
            v.description(
              'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
            ),
          ),
          billing_details: v.pipe(
            v.union([
              v.pipe(
                v.object({
                  enable_checkout: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description(
                      'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
                    ),
                  ),
                  purchase_order_number: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(100)),
                    v.description('Customer purchase order number. Appears on invoice documents.'),
                  ),
                  additional_information: v.pipe(
                    v.union([v.string(), v.null()]),
                    v.description(
                      'Notes or other information to include on this invoice. Appears on invoice documents.',
                    ),
                  ),
                  payment_terms: v.pipe(
                    v.object({
                      interval: v.pipe(
                        v.picklist(['day', 'week', 'month', 'year']),
                        v.description('Unit of time.'),
                      ),
                      frequency: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(1)),
                        v.description('Amount of time.'),
                      ),
                    }),
                    v.description(
                      'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
                    ),
                  ),
                }),
                v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
              ),
              v.null(),
            ]),
            v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
          ),
          billing_period: v.pipe(
            v.union([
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
              v.null(),
            ]),
            v.description(
              'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
            ),
          ),
          items: v.pipe(
            v.pipe(
              v.array(
                v.object({
                  price: v.pipe(
                    v.object({
                      id: v.pipe(
                        v.pipe(v.string(), v.regex(/^pri_[a-z\d]{26}$/)),
                        v.description('Unique Paddle ID for this price, prefixed with `pri_`.'),
                        v.metadata({ examples: ['pri_01gsz8z1q1n00f12qt82y31smh'] }),
                      ),
                      product_id: v.pipe(
                        v.pipe(v.string(), v.regex(/^pro_[a-z\d]{26}$/)),
                        v.description(
                          'Paddle ID for the product that this price is for, prefixed with `pro_`.',
                        ),
                        v.metadata({ examples: ['pro_01gsz97mq9pa4fkyy0wqenepkz'] }),
                      ),
                      description: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(500)),
                        v.description(
                          'Internal description for this price, not shown to customers. Typically notes for your team.',
                        ),
                      ),
                      type: v.pipe(
                        v.optional(v.picklist(['custom', 'standard']), 'standard'),
                        v.description(
                          'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
                        ),
                      ),
                      name: v.union([
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
                          v.description(
                            'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
                          ),
                        ),
                        v.null(),
                      ]),
                      billing_cycle: v.pipe(
                        v.union([
                          v.object({
                            interval: v.pipe(
                              v.picklist(['day', 'week', 'month', 'year']),
                              v.description('Unit of time.'),
                            ),
                            frequency: v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(1)),
                              v.description('Amount of time.'),
                            ),
                          }),
                          v.null(),
                        ]),
                        v.description(
                          'How often this price should be charged. `null` if price is non-recurring (one-time).',
                        ),
                      ),
                      trial_period: v.pipe(
                        v.union([
                          v.object({
                            interval: v.pipe(
                              v.picklist(['day', 'week', 'month', 'year']),
                              v.description('Unit of time.'),
                            ),
                            frequency: v.pipe(
                              v.pipe(v.number(), v.integer(), v.minValue(1)),
                              v.description('Amount of time.'),
                            ),
                            requires_payment_method: v.pipe(
                              v.optional(v.boolean(), true),
                              v.description(
                                'Whether this price requires a payment method (`true`) or not (`false`) when trialing. If `false`, customers can sign up for subscription without entering their payment details, often referred to as a "cardless trial."',
                              ),
                            ),
                            unit_price: v.optional(
                              v.pipe(
                                v.union([
                                  v.pipe(
                                    v.object({
                                      amount: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
                                        ),
                                      ),
                                      currency_code: v.optional(
                                        v.pipe(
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
                                          v.description(
                                            'Supported three-letter ISO 4217 currency code.',
                                          ),
                                        ),
                                      ),
                                    }),
                                    v.description(
                                      'A representation of monetary value unformatted in the lowest denomination with optional currency code.',
                                    ),
                                  ),
                                  v.null(),
                                ]),
                                v.description(
                                  'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
                                ),
                              ),
                            ),
                            unit_price_overrides: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.strictObject({
                                        country_codes: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.union([
                                                v.pipe(
                                                  v.picklist([
                                                    'AD',
                                                    'AE',
                                                    'AG',
                                                    'AI',
                                                    'AL',
                                                    'AM',
                                                    'AO',
                                                    'AR',
                                                    'AS',
                                                    'AT',
                                                    'AU',
                                                    'AW',
                                                    'AX',
                                                    'AZ',
                                                    'BA',
                                                    'BB',
                                                    'BD',
                                                    'BE',
                                                    'BF',
                                                    'BG',
                                                    'BH',
                                                    'BI',
                                                    'BJ',
                                                    'BL',
                                                    'BM',
                                                    'BN',
                                                    'BO',
                                                    'BQ',
                                                    'BR',
                                                    'BS',
                                                    'BT',
                                                    'BV',
                                                    'BW',
                                                    'BZ',
                                                    'CA',
                                                    'CC',
                                                    'CG',
                                                    'CH',
                                                    'CI',
                                                    'CK',
                                                    'CL',
                                                    'CM',
                                                    'CN',
                                                    'CO',
                                                    'CR',
                                                    'CV',
                                                    'CW',
                                                    'CX',
                                                    'CY',
                                                    'CZ',
                                                    'DE',
                                                    'DJ',
                                                    'DK',
                                                    'DM',
                                                    'DO',
                                                    'DZ',
                                                    'EC',
                                                    'EE',
                                                    'EG',
                                                    'EH',
                                                    'ER',
                                                    'ES',
                                                    'ET',
                                                    'FI',
                                                    'FJ',
                                                    'FK',
                                                    'FM',
                                                    'FO',
                                                    'FR',
                                                    'GA',
                                                    'GB',
                                                    'GD',
                                                    'GE',
                                                    'GF',
                                                    'GG',
                                                    'GH',
                                                    'GI',
                                                    'GL',
                                                    'GM',
                                                    'GN',
                                                    'GP',
                                                    'GQ',
                                                    'GR',
                                                    'GS',
                                                    'GT',
                                                    'GU',
                                                    'GW',
                                                    'GY',
                                                    'HK',
                                                    'HM',
                                                    'HN',
                                                    'HR',
                                                    'HU',
                                                    'ID',
                                                    'IE',
                                                    'IL',
                                                    'IM',
                                                    'IN',
                                                    'IO',
                                                    'IQ',
                                                    'IS',
                                                    'IT',
                                                    'JE',
                                                    'JM',
                                                    'JO',
                                                    'JP',
                                                    'KE',
                                                    'KG',
                                                    'KH',
                                                    'KI',
                                                    'KM',
                                                    'KN',
                                                    'KR',
                                                    'KW',
                                                    'KY',
                                                    'KZ',
                                                    'LA',
                                                    'LB',
                                                    'LC',
                                                    'LI',
                                                    'LK',
                                                    'LR',
                                                    'LS',
                                                    'LT',
                                                    'LU',
                                                    'LV',
                                                    'MA',
                                                    'MC',
                                                    'MD',
                                                    'ME',
                                                    'MF',
                                                    'MG',
                                                    'MH',
                                                    'MK',
                                                    'MN',
                                                    'MO',
                                                    'MP',
                                                    'MQ',
                                                    'MR',
                                                    'MS',
                                                    'MT',
                                                    'MU',
                                                    'MV',
                                                    'MW',
                                                    'MX',
                                                    'MY',
                                                    'MZ',
                                                    'NA',
                                                    'NC',
                                                    'NE',
                                                    'NF',
                                                    'NG',
                                                    'NL',
                                                    'NO',
                                                    'NP',
                                                    'NR',
                                                    'NU',
                                                    'NZ',
                                                    'OM',
                                                    'PA',
                                                    'PE',
                                                    'PF',
                                                    'PG',
                                                    'PH',
                                                    'PK',
                                                    'PL',
                                                    'PM',
                                                    'PN',
                                                    'PR',
                                                    'PS',
                                                    'PT',
                                                    'PW',
                                                    'PY',
                                                    'QA',
                                                    'RE',
                                                    'RO',
                                                    'RS',
                                                    'RW',
                                                    'SA',
                                                    'SB',
                                                    'SC',
                                                    'SE',
                                                    'SG',
                                                    'SH',
                                                    'SI',
                                                    'SJ',
                                                    'SK',
                                                    'SL',
                                                    'SM',
                                                    'SN',
                                                    'SR',
                                                    'ST',
                                                    'SV',
                                                    'SX',
                                                    'SZ',
                                                    'TC',
                                                    'TD',
                                                    'TF',
                                                    'TG',
                                                    'TH',
                                                    'TJ',
                                                    'TK',
                                                    'TL',
                                                    'TM',
                                                    'TN',
                                                    'TO',
                                                    'TR',
                                                    'TT',
                                                    'TV',
                                                    'TW',
                                                    'TZ',
                                                    'UA',
                                                    'UG',
                                                    'UM',
                                                    'US',
                                                    'UY',
                                                    'UZ',
                                                    'VA',
                                                    'VC',
                                                    'VG',
                                                    'VI',
                                                    'VN',
                                                    'VU',
                                                    'WF',
                                                    'WS',
                                                    'XK',
                                                    'YT',
                                                    'ZA',
                                                    'ZM',
                                                  ]),
                                                  v.description(
                                                    "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                                                  ),
                                                ),
                                                v.pipe(
                                                  v.picklist([
                                                    'AF',
                                                    'AQ',
                                                    'AN',
                                                    'BY',
                                                    'CD',
                                                    'CF',
                                                    'CU',
                                                    'CS',
                                                    'HT',
                                                    'IR',
                                                    'KP',
                                                    'LY',
                                                    'ML',
                                                    'MM',
                                                    'NI',
                                                    'RU',
                                                    'SO',
                                                    'SS',
                                                    'SD',
                                                    'SY',
                                                    'VE',
                                                    'YE',
                                                    'ZW',
                                                  ]),
                                                  v.description(
                                                    "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                                                  ),
                                                ),
                                              ]),
                                            ),
                                            v.minLength(1),
                                            v.check(
                                              (input) => new Set(input).size === input.length,
                                            ),
                                          ),
                                          v.description(
                                            'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
                                          ),
                                        ),
                                        unit_price: v.pipe(
                                          v.object({
                                            amount: v.pipe(
                                              v.string(),
                                              v.description(
                                                'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
                                              ),
                                            ),
                                            currency_code: v.optional(
                                              v.pipe(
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
                                                v.description(
                                                  'Supported three-letter ISO 4217 currency code.',
                                                ),
                                              ),
                                            ),
                                          }),
                                          v.description(
                                            'Override price. This price applies to customers located in the countries for this unit price override.',
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'Override price for the trial period. Customers located in the listed countries are charged the override price during the trial.',
                                      ),
                                    ),
                                  ),
                                  v.maxLength(250),
                                ),
                                v.description(
                                  'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
                                ),
                              ),
                            ),
                          }),
                          v.null(),
                        ]),
                        v.description(
                          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
                        ),
                      ),
                      tax_mode: v.pipe(
                        v.optional(
                          v.picklist(['account_setting', 'external', 'internal', 'location']),
                          'account_setting',
                        ),
                        v.description('How tax is calculated for this price.'),
                      ),
                      unit_price: v.pipe(
                        v.object({
                          amount: v.pipe(
                            v.string(),
                            v.description(
                              'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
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
                        }),
                        v.description(
                          'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
                        ),
                      ),
                      unit_price_overrides: v.pipe(
                        v.pipe(
                          v.array(
                            v.strictObject({
                              country_codes: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.union([
                                      v.pipe(
                                        v.picklist([
                                          'AD',
                                          'AE',
                                          'AG',
                                          'AI',
                                          'AL',
                                          'AM',
                                          'AO',
                                          'AR',
                                          'AS',
                                          'AT',
                                          'AU',
                                          'AW',
                                          'AX',
                                          'AZ',
                                          'BA',
                                          'BB',
                                          'BD',
                                          'BE',
                                          'BF',
                                          'BG',
                                          'BH',
                                          'BI',
                                          'BJ',
                                          'BL',
                                          'BM',
                                          'BN',
                                          'BO',
                                          'BQ',
                                          'BR',
                                          'BS',
                                          'BT',
                                          'BV',
                                          'BW',
                                          'BZ',
                                          'CA',
                                          'CC',
                                          'CG',
                                          'CH',
                                          'CI',
                                          'CK',
                                          'CL',
                                          'CM',
                                          'CN',
                                          'CO',
                                          'CR',
                                          'CV',
                                          'CW',
                                          'CX',
                                          'CY',
                                          'CZ',
                                          'DE',
                                          'DJ',
                                          'DK',
                                          'DM',
                                          'DO',
                                          'DZ',
                                          'EC',
                                          'EE',
                                          'EG',
                                          'EH',
                                          'ER',
                                          'ES',
                                          'ET',
                                          'FI',
                                          'FJ',
                                          'FK',
                                          'FM',
                                          'FO',
                                          'FR',
                                          'GA',
                                          'GB',
                                          'GD',
                                          'GE',
                                          'GF',
                                          'GG',
                                          'GH',
                                          'GI',
                                          'GL',
                                          'GM',
                                          'GN',
                                          'GP',
                                          'GQ',
                                          'GR',
                                          'GS',
                                          'GT',
                                          'GU',
                                          'GW',
                                          'GY',
                                          'HK',
                                          'HM',
                                          'HN',
                                          'HR',
                                          'HU',
                                          'ID',
                                          'IE',
                                          'IL',
                                          'IM',
                                          'IN',
                                          'IO',
                                          'IQ',
                                          'IS',
                                          'IT',
                                          'JE',
                                          'JM',
                                          'JO',
                                          'JP',
                                          'KE',
                                          'KG',
                                          'KH',
                                          'KI',
                                          'KM',
                                          'KN',
                                          'KR',
                                          'KW',
                                          'KY',
                                          'KZ',
                                          'LA',
                                          'LB',
                                          'LC',
                                          'LI',
                                          'LK',
                                          'LR',
                                          'LS',
                                          'LT',
                                          'LU',
                                          'LV',
                                          'MA',
                                          'MC',
                                          'MD',
                                          'ME',
                                          'MF',
                                          'MG',
                                          'MH',
                                          'MK',
                                          'MN',
                                          'MO',
                                          'MP',
                                          'MQ',
                                          'MR',
                                          'MS',
                                          'MT',
                                          'MU',
                                          'MV',
                                          'MW',
                                          'MX',
                                          'MY',
                                          'MZ',
                                          'NA',
                                          'NC',
                                          'NE',
                                          'NF',
                                          'NG',
                                          'NL',
                                          'NO',
                                          'NP',
                                          'NR',
                                          'NU',
                                          'NZ',
                                          'OM',
                                          'PA',
                                          'PE',
                                          'PF',
                                          'PG',
                                          'PH',
                                          'PK',
                                          'PL',
                                          'PM',
                                          'PN',
                                          'PR',
                                          'PS',
                                          'PT',
                                          'PW',
                                          'PY',
                                          'QA',
                                          'RE',
                                          'RO',
                                          'RS',
                                          'RW',
                                          'SA',
                                          'SB',
                                          'SC',
                                          'SE',
                                          'SG',
                                          'SH',
                                          'SI',
                                          'SJ',
                                          'SK',
                                          'SL',
                                          'SM',
                                          'SN',
                                          'SR',
                                          'ST',
                                          'SV',
                                          'SX',
                                          'SZ',
                                          'TC',
                                          'TD',
                                          'TF',
                                          'TG',
                                          'TH',
                                          'TJ',
                                          'TK',
                                          'TL',
                                          'TM',
                                          'TN',
                                          'TO',
                                          'TR',
                                          'TT',
                                          'TV',
                                          'TW',
                                          'TZ',
                                          'UA',
                                          'UG',
                                          'UM',
                                          'US',
                                          'UY',
                                          'UZ',
                                          'VA',
                                          'VC',
                                          'VG',
                                          'VI',
                                          'VN',
                                          'VU',
                                          'WF',
                                          'WS',
                                          'XK',
                                          'YT',
                                          'ZA',
                                          'ZM',
                                        ]),
                                        v.description(
                                          "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.picklist([
                                          'AF',
                                          'AQ',
                                          'AN',
                                          'BY',
                                          'CD',
                                          'CF',
                                          'CU',
                                          'CS',
                                          'HT',
                                          'IR',
                                          'KP',
                                          'LY',
                                          'ML',
                                          'MM',
                                          'NI',
                                          'RU',
                                          'SO',
                                          'SS',
                                          'SD',
                                          'SY',
                                          'VE',
                                          'YE',
                                          'ZW',
                                        ]),
                                        v.description(
                                          "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                                        ),
                                      ),
                                    ]),
                                  ),
                                  v.minLength(1),
                                  v.check((input) => new Set(input).size === input.length),
                                ),
                                v.description(
                                  'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
                                ),
                              ),
                              unit_price: v.pipe(
                                v.object({
                                  amount: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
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
                                }),
                                v.description(
                                  'Override price. This price applies to customers located in the countries for this unit price override.',
                                ),
                              ),
                            }),
                          ),
                          v.maxLength(250),
                        ),
                        v.description(
                          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
                        ),
                      ),
                      quantity: v.pipe(
                        v.object({
                          minimum: v.pipe(
                            v.optional(
                              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999999999)),
                              1,
                            ),
                            v.description(
                              'Minimum quantity of the product related to this price that can be bought. Required if `maximum` set.',
                            ),
                            v.metadata({ examples: [1] }),
                          ),
                          maximum: v.pipe(
                            v.optional(
                              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999999999)),
                              100,
                            ),
                            v.description(
                              'Maximum quantity of the product related to this price that can be bought. Required if `minimum` set. Must be greater than or equal to the `minimum` value.',
                            ),
                            v.metadata({ examples: [100] }),
                          ),
                        }),
                        v.description(
                          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
                        ),
                        v.metadata({ examples: [{ minimum: 1, maximum: 100 }] }),
                      ),
                      status: v.pipe(
                        v.optional(v.picklist(['active', 'archived']), 'active'),
                        v.description('Whether this entity can be used in Paddle.'),
                      ),
                      custom_data: v.pipe(
                        v.union([
                          v.pipe(
                            v.pipe(
                              v.partial(v.looseObject({})),
                              v.check((input) =>
                                Object.values(input).every(
                                  (value) => v.safeParse(v.any(), value).success,
                                ),
                              ),
                            ),
                            v.description('Your own structured key-value data.'),
                            v.metadata({ examples: [{ customer_reference_id: 'abcd1234' }] }),
                          ),
                          v.null(),
                        ]),
                        v.description('Your own structured key-value data.'),
                      ),
                      import_meta: v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              external_id: v.optional(
                                v.union([
                                  v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                                    v.description(
                                      'Reference or identifier for this entity from the provider where it was imported from.',
                                    ),
                                    v.metadata({
                                      examples: ['9b95b0b8-e10f-441a-862e-1936a6d818ab'],
                                    }),
                                  ),
                                  v.null(),
                                ]),
                              ),
                              imported_from: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                                v.description(
                                  'Name of the platform or provider where this entity was imported from.',
                                ),
                                v.metadata({ examples: ['paddle_classic'] }),
                              ),
                            }),
                            v.description(
                              'Import information for this entity. `null` if this entity is not imported.',
                            ),
                          ),
                          v.null(),
                        ]),
                        v.description(
                          'Import information for this entity. `null` if this entity is not imported.',
                        ),
                      ),
                      created_at: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
                        ),
                        v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
                      ),
                      updated_at: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
                        ),
                        v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
                      ),
                    }),
                    v.description('Represents a price entity.'),
                  ),
                  quantity: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Quantity of this item on the transaction.'),
                  ),
                  proration: v.pipe(
                    v.union([
                      v.pipe(
                        v.object({
                          rate: v.pipe(
                            v.string(),
                            v.description('Rate used to calculate proration.'),
                          ),
                          billing_period: v.pipe(
                            v.object({
                              starts_at: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'RFC 3339 datetime string of when this period starts.',
                                ),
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
                    v.description(
                      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
                    ),
                  ),
                }),
              ),
              v.minLength(1),
              v.maxLength(100),
            ),
            v.description(
              'List of items on this transaction. For calculated totals, use `details.line_items`.',
            ),
          ),
          details: v.pipe(
            v.object({
              tax_rates_used: v.pipe(
                v.array(
                  v.object({
                    tax_rate: v.pipe(
                      v.string(),
                      v.description('Rate used to calculate tax for this transaction.'),
                      v.metadata({ examples: ['0.2'] }),
                    ),
                    totals: v.pipe(
                      v.object({
                        subtotal: v.pipe(
                          v.string(),
                          v.description(
                            'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                          ),
                          v.metadata({ examples: ['15000'] }),
                        ),
                        discount: v.pipe(
                          v.string(),
                          v.description(
                            'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                          ),
                          v.metadata({ examples: ['0'] }),
                        ),
                        tax: v.pipe(
                          v.string(),
                          v.description('Total tax on the subtotal.'),
                          v.metadata({ examples: ['1500'] }),
                        ),
                        total: v.pipe(
                          v.string(),
                          v.description('Total after discount and tax.'),
                          v.metadata({ examples: ['16500'] }),
                        ),
                      }),
                      v.description('Calculated totals for the tax applied to this transaction.'),
                    ),
                  }),
                ),
                v.description('List of tax rates applied for this transaction.'),
              ),
              totals: v.pipe(
                v.object({
                  subtotal: v.pipe(
                    v.string(),
                    v.description(
                      'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                    ),
                    v.metadata({ examples: ['15000'] }),
                  ),
                  discount: v.pipe(
                    v.string(),
                    v.description(
                      'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                    ),
                    v.metadata({ examples: ['0'] }),
                  ),
                  tax: v.pipe(
                    v.string(),
                    v.description('Total tax on the subtotal.'),
                    v.metadata({ examples: ['1500'] }),
                  ),
                  total: v.pipe(
                    v.string(),
                    v.description('Total after discount and tax.'),
                    v.metadata({ examples: ['16500'] }),
                  ),
                  credit: v.pipe(
                    v.string(),
                    v.description(
                      "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
                    ),
                    v.metadata({ examples: ['0'] }),
                  ),
                  credit_to_balance: v.pipe(
                    v.string(),
                    v.description(
                      'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
                    ),
                    v.metadata({ examples: ['0'] }),
                  ),
                  balance: v.pipe(
                    v.string(),
                    v.description('Total due on a transaction after credits and any payments.'),
                    v.metadata({ examples: ['16500'] }),
                  ),
                  grand_total: v.pipe(
                    v.string(),
                    v.description(
                      'Total due on a transaction after credits but before any payments.',
                    ),
                    v.metadata({ examples: ['16500'] }),
                  ),
                  grand_total_tax: v.pipe(
                    v.string(),
                    v.description(
                      'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
                    ),
                    v.metadata({ examples: ['83'] }),
                  ),
                  fee: v.pipe(
                    v.union([v.string(), v.null()]),
                    v.description(
                      'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
                    ),
                    v.metadata({ examples: ['825'] }),
                  ),
                  earnings: v.pipe(
                    v.union([v.string(), v.null()]),
                    v.description(
                      'Total earnings for this transaction. This is the total minus the Paddle fee. `null` until the transaction is `completed` and the fee is processed.',
                    ),
                    v.metadata({ examples: ['15675'] }),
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
                    v.description(
                      'Three-letter ISO 4217 currency code of the currency used for this transaction.',
                    ),
                  ),
                }),
                v.description(
                  'Breakdown of the total for a transaction. These numbers can be negative when dealing with subscription updates that result in credit.',
                ),
              ),
              adjusted_totals: v.pipe(
                v.object({
                  subtotal: v.pipe(
                    v.string(),
                    v.description(
                      'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                    ),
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
                  grand_total: v.pipe(
                    v.string(),
                    v.description('Total due after credits but before any payments.'),
                    v.metadata({ examples: ['16500'] }),
                  ),
                  grand_total_tax: v.pipe(
                    v.string(),
                    v.description(
                      'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
                    ),
                    v.metadata({ examples: ['83'] }),
                  ),
                  fee: v.pipe(
                    v.union([v.string(), v.null()]),
                    v.description(
                      'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
                    ),
                    v.metadata({ examples: ['825'] }),
                  ),
                  retained_fee: v.pipe(
                    v.string(),
                    v.description('Total Paddle fees retained for this adjustment.'),
                    v.metadata({ examples: ['300'] }),
                  ),
                  earnings: v.pipe(
                    v.union([v.string(), v.null()]),
                    v.description(
                      'Total earnings for this transaction. This is the total minus the fee.\n`null` until the transaction is `completed` and the fee is processed.',
                    ),
                    v.metadata({ examples: ['15675'] }),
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
                    v.description(
                      'Three-letter ISO 4217 currency code of the currency used for this transaction.',
                    ),
                  ),
                }),
                v.description('Breakdown of the totals for a transaction after adjustments.'),
              ),
              payout_totals: v.pipe(
                v.union([
                  v.pipe(
                    v.object({
                      subtotal: v.pipe(
                        v.string(),
                        v.description('Total before tax and fees.'),
                        v.metadata({ examples: ['15000'] }),
                      ),
                      discount: v.pipe(
                        v.string(),
                        v.description(
                          'Total discount as a result of any discounts applied.\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                        ),
                        v.metadata({ examples: ['0'] }),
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
                      credit: v.pipe(
                        v.string(),
                        v.description(
                          "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
                        ),
                        v.metadata({ examples: ['0'] }),
                      ),
                      credit_to_balance: v.pipe(
                        v.string(),
                        v.description(
                          'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
                        ),
                        v.metadata({ examples: ['0'] }),
                      ),
                      balance: v.pipe(
                        v.string(),
                        v.description('Total due on a transaction after credits and any payments.'),
                        v.metadata({ examples: ['16500'] }),
                      ),
                      grand_total: v.pipe(
                        v.string(),
                        v.description(
                          'Total due on a transaction after credits but before any payments.',
                        ),
                        v.metadata({ examples: ['16500'] }),
                      ),
                      grand_total_tax: v.pipe(
                        v.string(),
                        v.description(
                          'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
                        ),
                        v.metadata({ examples: ['83'] }),
                      ),
                      fee: v.pipe(
                        v.string(),
                        v.description('Total fee taken by Paddle for this payout.'),
                        v.metadata({ examples: ['825'] }),
                      ),
                      earnings: v.pipe(
                        v.string(),
                        v.description(
                          'Total earnings for this payout. This is the subtotal minus the Paddle fee.',
                        ),
                        v.metadata({ examples: ['15675'] }),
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
                      exchange_rate: v.pipe(
                        v.optional(v.string(), '1'),
                        v.description(
                          'Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.',
                        ),
                        v.metadata({ examples: ['1.0513135'] }),
                      ),
                      fee_rate: v.pipe(
                        v.string(),
                        v.description('Paddle fee rate that was applied to this transaction.'),
                        v.metadata({ examples: ['0.05'] }),
                      ),
                    }),
                    v.description(
                      'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
                    ),
                  ),
                  v.null(),
                ]),
                v.description(
                  'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
                ),
              ),
              adjusted_payout_totals: v.pipe(
                v.union([
                  v.pipe(
                    v.object({
                      subtotal: v.pipe(
                        v.string(),
                        v.description('Total before tax and fees.'),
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
                        v.description('Total fee taken by Paddle for this payout.'),
                        v.metadata({ examples: ['825'] }),
                      ),
                      retained_fee: v.pipe(
                        v.string(),
                        v.description('Paddle fees retained for this adjustment.'),
                        v.metadata({ examples: ['300'] }),
                      ),
                      chargeback_fee: v.pipe(
                        v.object({
                          amount: v.pipe(
                            v.string(),
                            v.description('Chargeback fee converted into the payout currency.'),
                            v.metadata({ examples: ['1680'] }),
                          ),
                          original: v.pipe(
                            v.union([
                              v.pipe(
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
                                v.description(
                                  'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
                                ),
                              ),
                              v.null(),
                            ]),
                            v.description(
                              'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
                            ),
                          ),
                        }),
                        v.description(
                          'Details of any chargeback fees incurred for this transaction.',
                        ),
                      ),
                      earnings: v.pipe(
                        v.string(),
                        v.description(
                          'Total earnings for this payout. This is the subtotal minus the fee.',
                        ),
                        v.metadata({ examples: ['15675'] }),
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
                      exchange_rate: v.pipe(
                        v.string(),
                        v.description(
                          'Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.',
                        ),
                        v.metadata({ examples: ['1.0513135'] }),
                      ),
                    }),
                    v.description(
                      'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
                    ),
                  ),
                  v.null(),
                ]),
                v.description(
                  'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
                ),
              ),
              line_items: v.pipe(
                v.array(
                  v.object({
                    price_id: v.pipe(
                      v.pipe(v.string(), v.regex(/^pri_[a-z\d]{26}$/)),
                      v.description(
                        'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.',
                      ),
                      v.metadata({ examples: ['pri_01gsz8z1q1n00f12qt82y31smh'] }),
                    ),
                    quantity: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Quantity of this transaction line item.'),
                    ),
                    proration: v.pipe(
                      v.union([
                        v.pipe(
                          v.object({
                            rate: v.pipe(
                              v.string(),
                              v.description('Rate used to calculate proration.'),
                            ),
                            billing_period: v.pipe(
                              v.object({
                                starts_at: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description(
                                    'RFC 3339 datetime string of when this period starts.',
                                  ),
                                  v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
                                ),
                                ends_at: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description(
                                    'RFC 3339 datetime string of when this period ends.',
                                  ),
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
                      v.description(
                        'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
                      ),
                    ),
                    tax_rate: v.pipe(
                      v.string(),
                      v.description('Rate used to calculate tax for this transaction line item.'),
                      v.metadata({ examples: ['0.2'] }),
                    ),
                    unit_totals: v.pipe(
                      v.object({
                        subtotal: v.pipe(
                          v.string(),
                          v.description(
                            'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                          ),
                          v.metadata({ examples: ['15000'] }),
                        ),
                        discount: v.pipe(
                          v.string(),
                          v.description(
                            'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                          ),
                          v.metadata({ examples: ['0'] }),
                        ),
                        tax: v.pipe(
                          v.string(),
                          v.description('Total tax on the subtotal.'),
                          v.metadata({ examples: ['1500'] }),
                        ),
                        total: v.pipe(
                          v.string(),
                          v.description('Total after discount and tax.'),
                          v.metadata({ examples: ['16500'] }),
                        ),
                      }),
                      v.description(
                        'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
                      ),
                    ),
                    totals: v.pipe(
                      v.object({
                        subtotal: v.pipe(
                          v.string(),
                          v.description(
                            'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                          ),
                          v.metadata({ examples: ['15000'] }),
                        ),
                        discount: v.pipe(
                          v.string(),
                          v.description(
                            'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                          ),
                          v.metadata({ examples: ['0'] }),
                        ),
                        tax: v.pipe(
                          v.string(),
                          v.description('Total tax on the subtotal.'),
                          v.metadata({ examples: ['1500'] }),
                        ),
                        total: v.pipe(
                          v.string(),
                          v.description('Total after discount and tax.'),
                          v.metadata({ examples: ['16500'] }),
                        ),
                      }),
                      v.description(
                        'Breakdown of a charge in the lowest denomination of a currency (e.g. cents for USD).',
                      ),
                    ),
                    product: v.pipe(
                      v.object({
                        id: v.pipe(
                          v.pipe(v.string(), v.regex(/^pro_[a-z\d]{26}$/)),
                          v.description('Unique Paddle ID for this product, prefixed with `pro_`.'),
                          v.metadata({ examples: ['pro_01gsz97mq9pa4fkyy0wqenepkz'] }),
                        ),
                        name: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                          v.description('Name of this product.'),
                        ),
                        description: v.pipe(
                          v.union([v.string(), v.null()]),
                          v.description('Short description for this product.'),
                        ),
                        type: v.pipe(
                          v.optional(v.picklist(['custom', 'standard']), 'standard'),
                          v.description(
                            'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
                          ),
                        ),
                        tax_category: v.pipe(
                          v.picklist([
                            'digital-goods',
                            'ebooks',
                            'implementation-services',
                            'professional-services',
                            'saas',
                            'software-programming-services',
                            'standard',
                            'training-services',
                            'website-hosting',
                          ]),
                          v.description(
                            'Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.',
                          ),
                        ),
                        image_url: v.pipe(
                          v.union([
                            v.pipe(
                              v.pipe(v.string(), v.url(), v.minCodePoints(1)),
                              v.description('A URL to an image.'),
                            ),
                            v.null(),
                            v.pipe(v.string(), v.codePoints(0)),
                          ]),
                          v.description(
                            'Image for this product. Included in the checkout and on some customer documents.',
                          ),
                        ),
                        custom_data: v.pipe(
                          v.union([
                            v.pipe(
                              v.pipe(
                                v.partial(v.looseObject({})),
                                v.check((input) =>
                                  Object.values(input).every(
                                    (value) => v.safeParse(v.any(), value).success,
                                  ),
                                ),
                              ),
                              v.description('Your own structured key-value data.'),
                              v.metadata({ examples: [{ customer_reference_id: 'abcd1234' }] }),
                            ),
                            v.null(),
                          ]),
                          v.description('Your own structured key-value data.'),
                        ),
                        status: v.pipe(
                          v.optional(v.picklist(['active', 'archived']), 'active'),
                          v.description('Whether this entity can be used in Paddle.'),
                        ),
                        import_meta: v.pipe(
                          v.union([
                            v.pipe(
                              v.object({
                                external_id: v.optional(
                                  v.union([
                                    v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                                      v.description(
                                        'Reference or identifier for this entity from the provider where it was imported from.',
                                      ),
                                      v.metadata({
                                        examples: ['9b95b0b8-e10f-441a-862e-1936a6d818ab'],
                                      }),
                                    ),
                                    v.null(),
                                  ]),
                                ),
                                imported_from: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                                  v.description(
                                    'Name of the platform or provider where this entity was imported from.',
                                  ),
                                  v.metadata({ examples: ['paddle_classic'] }),
                                ),
                              }),
                              v.description(
                                'Import information for this entity. `null` if this entity is not imported.',
                              ),
                            ),
                            v.null(),
                          ]),
                          v.description(
                            'Import information for this entity. `null` if this entity is not imported.',
                          ),
                        ),
                        created_at: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
                          ),
                          v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
                        ),
                        updated_at: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
                          ),
                          v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
                        ),
                      }),
                      v.description(
                        'Related product entity for this transaction line item price. Reflects the entity at the time it was added to the transaction.',
                      ),
                    ),
                    id: v.pipe(
                      v.pipe(v.string(), v.regex(/^txnitm_[a-z\d]{26}$/)),
                      v.description(
                        'Unique Paddle ID for this transaction item, prefixed with `txnitm_`. Used when working with [adjustments](https://developer.paddle.com/build/transactions/create-transaction-adjustments).',
                      ),
                      v.metadata({ examples: ['txnitm_01gm302t81w94gyjpjpqypkzkf'] }),
                    ),
                  }),
                ),
                v.description(
                  'Information about line items for this transaction. Different from transaction `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
                ),
              ),
            }),
            v.description(
              'Calculated totals for a transaction, including proration, discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction.',
            ),
          ),
          payments: v.pipe(
            v.array(
              v.object({
                payment_attempt_id: v.pipe(
                  v.string(),
                  v.description('UUID for this payment attempt.'),
                  v.metadata({ examples: ['497f776b-851d-4ebf-89ab-8ba0f75d2d6a'] }),
                ),
                stored_payment_method_id: v.pipe(
                  v.string(),
                  v.description(
                    'UUID for the stored payment method used for this payment attempt. Deprecated - use `payment_method_id` instead.',
                  ),
                  v.metadata({
                    examples: ['7636e781-3969-49f4-9c77-8226232e28a6'],
                    deprecated: true,
                  }),
                ),
                payment_method_id: v.pipe(
                  v.union([
                    v.pipe(
                      v.pipe(v.string(), v.regex(/^paymtd_[a-z\d]{26}$/)),
                      v.description(
                        'Unique Paddle ID for this payment method entity, prefixed with `paymtd_`.',
                      ),
                      v.metadata({ examples: ['paymtd_01hkm9xwqpbbpr1ksmvg3sx3v1'] }),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'Paddle ID of the payment method used for this payment attempt, prefixed with `paymtd_`.',
                  ),
                ),
                amount: v.pipe(
                  v.string(),
                  v.description(
                    'Amount for collection in the lowest denomination of a currency (e.g. cents for USD).',
                  ),
                  v.metadata({ examples: ['1050'] }),
                ),
                status: v.pipe(
                  v.picklist([
                    'authorized',
                    'authorized_flagged',
                    'canceled',
                    'captured',
                    'error',
                    'action_required',
                    'pending_no_action_required',
                    'created',
                    'unknown',
                    'dropped',
                  ]),
                  v.description('Status of this payment attempt.'),
                ),
                error_code: v.pipe(
                  v.union([
                    v.pipe(
                      v.picklist([
                        'already_canceled',
                        'already_refunded',
                        'authentication_failed',
                        'blocked_by_policy',
                        'blocked_card',
                        'canceled',
                        'declined',
                        'declined_not_retryable',
                        'expired_card',
                        'fraud',
                        'invalid_amount',
                        'invalid_payment_details',
                        'issuer_unavailable',
                        'not_enough_balance',
                        'preferred_network_not_supported',
                        'prepaid_card_not_supported',
                        'psp_error',
                        'redacted_payment_method',
                        'system_error',
                        'transaction_not_permitted',
                        'unknown',
                      ]),
                      v.description(
                        'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
                      ),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
                  ),
                ),
                method_details: v.pipe(
                  v.object({
                    type: v.pipe(
                      v.picklist([
                        'alipay',
                        'apple_pay',
                        'bancontact',
                        'blik',
                        'card',
                        'google_pay',
                        'ideal',
                        'kakao_pay',
                        'korea_local',
                        'south_korea_local_card',
                        'mb_way',
                        'naver_pay',
                        'offline',
                        'payco',
                        'paypal',
                        'pix',
                        'samsung_pay',
                        'unknown',
                        'upi',
                        'wechat_pay',
                        'wire_transfer',
                      ]),
                      v.description('Type of payment method used for this payment attempt.'),
                    ),
                    underlying_details: v.pipe(
                      v.union([
                        v.pipe(
                          v.object({
                            korea_local: v.union([
                              v.pipe(
                                v.object({
                                  type: v.pipe(
                                    v.picklist([
                                      'bc',
                                      'citi',
                                      'hana',
                                      'hyundai',
                                      'jeju',
                                      'jeonbuk',
                                      'kakaobank',
                                      'kakaopay',
                                      'kbank',
                                      'kdbbank',
                                      'kookmin',
                                      'kwangju',
                                      'lotte',
                                      'mg',
                                      'naverpaycard',
                                      'naverpaypoint',
                                      'nh',
                                      'payco',
                                      'post',
                                      'samsung',
                                      'samsungpay',
                                      'savingsbank',
                                      'shinhan',
                                      'shinhyup',
                                      'suhyup',
                                      'tossbank',
                                      'unknown',
                                      'woori',
                                    ]),
                                    v.description(
                                      'Type of Korean payment method used to pay. Deprecated - use top-level type objects instead.',
                                    ),
                                    v.metadata({ deprecated: true }),
                                  ),
                                }),
                                v.description(
                                  'Information about the Korean payment method used to pay. `null` unless the type is `korea_local`. Deprecated - use top-level type objects instead.',
                                ),
                                v.metadata({ deprecated: true }),
                              ),
                              v.null(),
                            ]),
                          }),
                          v.description(
                            'Information about the underlying payment method used to pay. Populated for payment methods that offer multiple payment options, like `korea_local`. Deprecated - use top-level type objects instead.',
                          ),
                          v.metadata({ deprecated: true }),
                        ),
                        v.null(),
                      ]),
                      v.metadata({ deprecated: true }),
                    ),
                    south_korea_local_card: v.pipe(
                      v.union([
                        v.pipe(
                          v.partial(
                            v.object({
                              type: v.pipe(
                                v.picklist([
                                  'bc',
                                  'citi',
                                  'hana',
                                  'hyundai',
                                  'jeju',
                                  'jeonbuk',
                                  'kakaobank',
                                  'kbank',
                                  'kdbbank',
                                  'kookmin',
                                  'kwangju',
                                  'lotte',
                                  'mg',
                                  'nh',
                                  'post',
                                  'samsung',
                                  'savingsbank',
                                  'shinhan',
                                  'shinhyup',
                                  'suhyup',
                                  'tossbank',
                                  'unknown',
                                  'woori',
                                ]),
                                v.description('Type of Korean credit or debit card used to pay.'),
                              ),
                              last4: v.pipe(
                                v.string(),
                                v.description('Last four digits of the card used to pay.'),
                                v.metadata({ examples: ['4242'] }),
                              ),
                            }),
                          ),
                          v.description(
                            'Information about the Korean credit or debit card used to pay.',
                          ),
                        ),
                        v.null(),
                      ]),
                      v.description(
                        'Information about the Korean credit or debit card used to pay. `null` unless `type` is `south_korea_local_card`.',
                      ),
                    ),
                    card: v.pipe(
                      v.union([
                        v.pipe(
                          v.object({
                            type: v.pipe(
                              v.picklist([
                                'american_express',
                                'diners_club',
                                'discover',
                                'jcb',
                                'mada',
                                'maestro',
                                'mastercard',
                                'union_pay',
                                'unknown',
                                'visa',
                              ]),
                              v.description('Type of credit or debit card used to pay.'),
                            ),
                            last4: v.pipe(
                              v.string(),
                              v.description('Last four digits of the card used to pay.'),
                              v.metadata({ examples: ['4242'] }),
                            ),
                            expiry_month: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Month of the expiry date of the card used to pay.'),
                              v.metadata({ examples: [12] }),
                            ),
                            expiry_year: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Year of the expiry date of the card used to pay.'),
                              v.metadata({ examples: [2028] }),
                            ),
                            cardholder_name: v.pipe(
                              v.string(),
                              v.description('The name on the card used to pay.'),
                            ),
                          }),
                          v.description('Card metadata'),
                        ),
                        v.null(),
                      ]),
                      v.description(
                        'Information about the credit or debit card used to pay. `null` unless `type` is `card`.',
                      ),
                    ),
                    paypal: v.pipe(
                      v.union([
                        v.pipe(
                          v.object({
                            email: v.pipe(
                              v.string(),
                              v.description('Email address associated with the PayPal account.'),
                              v.metadata({ examples: ['john.doe@example.com'] }),
                            ),
                            reference: v.pipe(
                              v.union([v.string(), v.null()]),
                              v.description(
                                'PayPal billing agreement identifier. Only populated for subscription payments where a billing agreement was created between the customer and PayPal. `null` for one-off PayPal payments.',
                              ),
                            ),
                          }),
                          v.description('PayPal payment attempt metadata'),
                        ),
                        v.null(),
                      ]),
                      v.description(
                        'Information about the PayPal account used to pay. `null` unless `type` is `paypal`.',
                      ),
                    ),
                  }),
                  v.description('Information about the payment method used for a payment attempt.'),
                ),
                created_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
                  ),
                  v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
                ),
                captured_at: v.pipe(
                  v.union([
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('RFC 3339 datetime string.'),
                      v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
                    ),
                    v.null(),
                  ]),
                  v.description(
                    'RFC 3339 datetime string of when this payment was captured. `null` if `status` is not `captured`.',
                  ),
                ),
              }),
            ),
            v.description(
              'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
            ),
          ),
          checkout: v.pipe(
            v.union([
              v.pipe(
                v.object({
                  url: v.pipe(
                    v.union([v.string(), v.null()]),
                    v.description(
                      'Paddle Checkout URL for this transaction, composed of the URL passed in the request or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
                    ),
                  ),
                }),
                v.description(
                  'Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.',
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.',
            ),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
            ),
            v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
          ),
          updated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
            ),
            v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
          ),
          billed_at: v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string.'),
                v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
              ),
              v.null(),
            ]),
            v.description(
              "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
            ),
          ),
          revised_at: v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string.'),
                v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
              ),
              v.null(),
            ]),
            v.description(
              'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
            ),
          ),
        }),
        v.description('New or changed entity.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
