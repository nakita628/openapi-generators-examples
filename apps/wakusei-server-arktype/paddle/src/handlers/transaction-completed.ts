import { os } from '@orpc/server'
import { type } from 'arktype'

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
          .and(/^txn_[a-z\d]{26}$/)
          .describe('Unique Paddle ID for this transaction entity, prefixed with `txn_`.'),
        status: type(
          "'draft' | 'ready' | 'billed' | 'paid' | 'completed' | 'canceled' | 'past_due'",
        ).describe(
          'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
        ),
        customer_id: type(
          type('string')
            .and(/^ctm_[a-z\d]{26}$/)
            .describe('Unique Paddle ID for this customer entity, prefixed with `ctm_`.'),
        )
          .or('null')
          .describe(
            'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
          ),
        address_id: type(
          type('string')
            .and(/^add_[a-z\d]{26}$/)
            .describe('Unique Paddle ID for this address entity, prefixed with `add_`.'),
        )
          .or('null')
          .describe('Paddle ID of the address that this transaction is for, prefixed with `add_`.'),
        business_id: type(
          type('string')
            .and(/^biz_[a-z\d]{26}$/)
            .describe('Unique Paddle ID for this business entity, prefixed with `biz_`.'),
        )
          .or('null')
          .describe(
            'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
          ),
        custom_data: type(
          type({})
            .narrow((data) => Object.values(data).every((value) => type('unknown').allows(value)))
            .describe('Your own structured key-value data.'),
        )
          .or('null')
          .describe('Your own structured key-value data.'),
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
          .describe(
            'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
          ),
        origin: type(
          "'api' | 'subscription_charge' | 'subscription_payment_method_change' | 'subscription_recurring' | 'subscription_update' | 'web'",
        ).describe('Describes how this transaction was created.'),
        subscription_id: type(
          type('string')
            .and(/^sub_[a-z\d]{26}$/)
            .describe('Unique Paddle ID for this subscription entity, prefixed with `sub_`.'),
        )
          .or('null')
          .describe(
            'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
          ),
        invoice_id: type('string | null').describe(
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        ),
        invoice_number: type('string | null').describe(
          'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
        ),
        collection_mode: type("'automatic' | 'manual'").describe(
          'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
        ),
        discount_id: type(
          type('string')
            .and(/^dsc_[a-z\d]{26}$/)
            .describe('Unique Paddle ID for this discount, prefixed with `dsc_`.'),
        )
          .or('null')
          .describe('Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.'),
        billing_details: type(
          type({
            enable_checkout: type('boolean').describe(
              'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
            ),
            purchase_order_number: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              )
              .describe('Customer purchase order number. Appears on invoice documents.'),
            additional_information: type('string | null').describe(
              'Notes or other information to include on this invoice. Appears on invoice documents.',
            ),
            payment_terms: type({
              interval: type("'day' | 'week' | 'month' | 'year'").describe('Unit of time.'),
              frequency: type('number.integer >= 1').describe('Amount of time.'),
            }).describe(
              'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
            ),
          }).describe('Details for invoicing. Required if `collection_mode` is `manual`.'),
        )
          .or('null')
          .describe('Details for invoicing. Required if `collection_mode` is `manual`.'),
        billing_period: type(
          type({
            starts_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC 3339 datetime string of when this period starts.'),
            ends_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC 3339 datetime string of when this period ends.'),
          }),
        )
          .or('null')
          .describe(
            'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
          ),
        items: type(
          type(
            type({
              price: type({
                id: type('string')
                  .and(/^pri_[a-z\d]{26}$/)
                  .describe('Unique Paddle ID for this price, prefixed with `pri_`.'),
                product_id: type('string')
                  .and(/^pro_[a-z\d]{26}$/)
                  .describe(
                    'Paddle ID for the product that this price is for, prefixed with `pro_`.',
                  ),
                description: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
                  )
                  .describe(
                    'Internal description for this price, not shown to customers. Typically notes for your team.',
                  ),
                type: type("'custom' | 'standard'").describe(
                  'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
                ),
                name: type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
                    )
                    .describe(
                      'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
                    ),
                ).or('null'),
                billing_cycle: type(
                  type({
                    interval: type("'day' | 'week' | 'month' | 'year'").describe('Unit of time.'),
                    frequency: type('number.integer >= 1').describe('Amount of time.'),
                  }),
                )
                  .or('null')
                  .describe(
                    'How often this price should be charged. `null` if price is non-recurring (one-time).',
                  ),
                trial_period: type(
                  type({
                    interval: type("'day' | 'week' | 'month' | 'year'").describe('Unit of time.'),
                    frequency: type('number.integer >= 1').describe('Amount of time.'),
                    requires_payment_method: type('boolean').describe(
                      'Whether this price requires a payment method (`true`) or not (`false`) when trialing. If `false`, customers can sign up for subscription without entering their payment details, often referred to as a "cardless trial."',
                    ),
                    'unit_price?': type(
                      type({
                        amount: type('string').describe(
                          'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
                        ),
                        'currency_code?': type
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
                      }).describe(
                        'A representation of monetary value unformatted in the lowest denomination with optional currency code.',
                      ),
                    )
                      .or('null')
                      .describe(
                        'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
                      ),
                    'unit_price_overrides?': type(
                      type(
                        type({
                          country_codes: type(
                            type(
                              type(
                                type
                                  .enumerated(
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
                                  )
                                  .describe(
                                    "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                                  ),
                              ).or(
                                type
                                  .enumerated(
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
                                  )
                                  .describe(
                                    "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                                  ),
                              ),
                            ).array(),
                          )
                            .and(type('unknown[] >= 1'))
                            .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                            .describe(
                              'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
                            ),
                          unit_price: type({
                            amount: type('string').describe(
                              'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
                            ),
                            'currency_code?': type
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
                          }).describe(
                            'Override price. This price applies to customers located in the countries for this unit price override.',
                          ),
                          '+': 'reject',
                        }).describe(
                          'Override price for the trial period. Customers located in the listed countries are charged the override price during the trial.',
                        ),
                      ).array(),
                    )
                      .and(type('unknown[] <= 250'))
                      .describe(
                        'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
                      ),
                  }),
                )
                  .or('null')
                  .describe(
                    'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
                  ),
                tax_mode: type("'account_setting' | 'external' | 'internal' | 'location'").describe(
                  'How tax is calculated for this price.',
                ),
                unit_price: type({
                  amount: type('string').describe(
                    'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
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
                }).describe(
                  'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
                ),
                unit_price_overrides: type(
                  type(
                    type({
                      country_codes: type(
                        type(
                          type(
                            type
                              .enumerated(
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
                              )
                              .describe(
                                "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                              ),
                          ).or(
                            type
                              .enumerated(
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
                              )
                              .describe(
                                "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                              ),
                          ),
                        ).array(),
                      )
                        .and(type('unknown[] >= 1'))
                        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                        .describe(
                          'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
                        ),
                      unit_price: type({
                        amount: type('string').describe(
                          'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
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
                      }).describe(
                        'Override price. This price applies to customers located in the countries for this unit price override.',
                      ),
                      '+': 'reject',
                    }),
                  ).array(),
                )
                  .and(type('unknown[] <= 250'))
                  .describe(
                    'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
                  ),
                quantity: type({
                  minimum: type('number.integer >= 1 & number.integer <= 999999999').describe(
                    'Minimum quantity of the product related to this price that can be bought. Required if `maximum` set.',
                  ),
                  maximum: type('number.integer >= 1 & number.integer <= 999999999').describe(
                    'Maximum quantity of the product related to this price that can be bought. Required if `minimum` set. Must be greater than or equal to the `minimum` value.',
                  ),
                }).describe(
                  'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
                ),
                status: type("'active' | 'archived'").describe(
                  'Whether this entity can be used in Paddle.',
                ),
                custom_data: type(
                  type({})
                    .narrow((data) =>
                      Object.values(data).every((value) => type('unknown').allows(value)),
                    )
                    .describe('Your own structured key-value data.'),
                )
                  .or('null')
                  .describe('Your own structured key-value data.'),
                import_meta: type(
                  type({
                    'external_id?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                        )
                        .describe(
                          'Reference or identifier for this entity from the provider where it was imported from.',
                        ),
                    ).or('null'),
                    imported_from: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                      )
                      .describe(
                        'Name of the platform or provider where this entity was imported from.',
                      ),
                  }).describe(
                    'Import information for this entity. `null` if this entity is not imported.',
                  ),
                )
                  .or('null')
                  .describe(
                    'Import information for this entity. `null` if this entity is not imported.',
                  ),
                created_at: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
                ),
                updated_at: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
                ),
              }).describe('Represents a price entity.'),
              quantity: type('number.integer').describe(
                'Quantity of this item on the transaction.',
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
                .describe(
                  'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
                ),
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'List of items on this transaction. For calculated totals, use `details.line_items`.',
          ),
        details: type({
          tax_rates_used: type(
            type({
              tax_rate: type('string').describe('Rate used to calculate tax for this transaction.'),
              totals: type({
                subtotal: type('string').describe(
                  'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                ),
                discount: type('string').describe(
                  'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                ),
                tax: type('string').describe('Total tax on the subtotal.'),
                total: type('string').describe('Total after discount and tax.'),
              }).describe('Calculated totals for the tax applied to this transaction.'),
            }),
          )
            .array()
            .describe('List of tax rates applied for this transaction.'),
          totals: type({
            subtotal: type('string').describe(
              'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
            ),
            discount: type('string').describe(
              'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
            ),
            tax: type('string').describe('Total tax on the subtotal.'),
            total: type('string').describe('Total after discount and tax.'),
            credit: type('string').describe(
              "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
            ),
            credit_to_balance: type('string').describe(
              'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
            ),
            balance: type('string').describe(
              'Total due on a transaction after credits and any payments.',
            ),
            grand_total: type('string').describe(
              'Total due on a transaction after credits but before any payments.',
            ),
            grand_total_tax: type('string').describe(
              'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
            ),
            fee: type('string | null').describe(
              'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
            ),
            earnings: type('string | null').describe(
              'Total earnings for this transaction. This is the total minus the Paddle fee. `null` until the transaction is `completed` and the fee is processed.',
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
              .describe(
                'Three-letter ISO 4217 currency code of the currency used for this transaction.',
              ),
          }).describe(
            'Breakdown of the total for a transaction. These numbers can be negative when dealing with subscription updates that result in credit.',
          ),
          adjusted_totals: type({
            subtotal: type('string').describe(
              'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
            ),
            tax: type('string').describe('Total tax on the subtotal.'),
            total: type('string').describe('Total after tax.'),
            grand_total: type('string').describe(
              'Total due after credits but before any payments.',
            ),
            grand_total_tax: type('string').describe(
              'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
            ),
            fee: type('string | null').describe(
              'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
            ),
            retained_fee: type('string').describe(
              'Total Paddle fees retained for this adjustment.',
            ),
            earnings: type('string | null').describe(
              'Total earnings for this transaction. This is the total minus the fee.\n`null` until the transaction is `completed` and the fee is processed.',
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
              .describe(
                'Three-letter ISO 4217 currency code of the currency used for this transaction.',
              ),
          }).describe('Breakdown of the totals for a transaction after adjustments.'),
          payout_totals: type(
            type({
              subtotal: type('string').describe('Total before tax and fees.'),
              discount: type('string').describe(
                'Total discount as a result of any discounts applied.\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
              ),
              tax: type('string').describe('Total tax on the subtotal.'),
              total: type('string').describe('Total after tax.'),
              credit: type('string').describe(
                "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
              ),
              credit_to_balance: type('string').describe(
                'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
              ),
              balance: type('string').describe(
                'Total due on a transaction after credits and any payments.',
              ),
              grand_total: type('string').describe(
                'Total due on a transaction after credits but before any payments.',
              ),
              grand_total_tax: type('string').describe(
                'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
              ),
              fee: type('string').describe('Total fee taken by Paddle for this payout.'),
              earnings: type('string').describe(
                'Total earnings for this payout. This is the subtotal minus the Paddle fee.',
              ),
              currency_code: type(
                "'AUD' | 'CAD' | 'CHF' | 'CNY' | 'CZK' | 'DKK' | 'EUR' | 'GBP' | 'HUF' | 'PLN' | 'SEK' | 'USD' | 'ZAR'",
              ).describe(
                'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
              ),
              exchange_rate: type('string').describe(
                'Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.',
              ),
              fee_rate: type('string').describe(
                'Paddle fee rate that was applied to this transaction.',
              ),
            }).describe(
              'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
            ),
          )
            .or('null')
            .describe(
              'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
            ),
          adjusted_payout_totals: type(
            type({
              subtotal: type('string').describe('Total before tax and fees.'),
              tax: type('string').describe('Total tax on the subtotal.'),
              total: type('string').describe('Total after tax.'),
              fee: type('string').describe('Total fee taken by Paddle for this payout.'),
              retained_fee: type('string').describe('Paddle fees retained for this adjustment.'),
              chargeback_fee: type({
                amount: type('string').describe(
                  'Chargeback fee converted into the payout currency.',
                ),
                original: type(
                  type({
                    amount: type('string').describe(
                      'Fee amount for this chargeback in the original currency.',
                    ),
                    currency_code: type("'AUD' | 'CAD' | 'EUR' | 'GBP' | 'USD'").describe(
                      'Three-letter ISO 4217 currency code for the original chargeback fee.',
                    ),
                  }).describe(
                    'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
                  ),
                )
                  .or('null')
                  .describe(
                    'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
                  ),
              }).describe('Details of any chargeback fees incurred for this transaction.'),
              earnings: type('string').describe(
                'Total earnings for this payout. This is the subtotal minus the fee.',
              ),
              currency_code: type(
                "'AUD' | 'CAD' | 'CHF' | 'CNY' | 'CZK' | 'DKK' | 'EUR' | 'GBP' | 'HUF' | 'PLN' | 'SEK' | 'USD' | 'ZAR'",
              ).describe(
                'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
              ),
              exchange_rate: type('string').describe(
                'Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.',
              ),
            }).describe(
              'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
            ),
          )
            .or('null')
            .describe(
              'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
            ),
          line_items: type(
            type({
              price_id: type('string')
                .and(/^pri_[a-z\d]{26}$/)
                .describe(
                  'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.',
                ),
              quantity: type('number.integer').describe('Quantity of this transaction line item.'),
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
                .describe(
                  'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
                ),
              tax_rate: type('string').describe(
                'Rate used to calculate tax for this transaction line item.',
              ),
              unit_totals: type({
                subtotal: type('string').describe(
                  'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                ),
                discount: type('string').describe(
                  'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                ),
                tax: type('string').describe('Total tax on the subtotal.'),
                total: type('string').describe('Total after discount and tax.'),
              }).describe(
                'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
              ),
              totals: type({
                subtotal: type('string').describe(
                  'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                ),
                discount: type('string').describe(
                  'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                ),
                tax: type('string').describe('Total tax on the subtotal.'),
                total: type('string').describe('Total after discount and tax.'),
              }).describe(
                'Breakdown of a charge in the lowest denomination of a currency (e.g. cents for USD).',
              ),
              product: type({
                id: type('string')
                  .and(/^pro_[a-z\d]{26}$/)
                  .describe('Unique Paddle ID for this product, prefixed with `pro_`.'),
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                  )
                  .describe('Name of this product.'),
                description: type('string | null').describe('Short description for this product.'),
                type: type("'custom' | 'standard'").describe(
                  'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
                ),
                tax_category: type(
                  "'digital-goods' | 'ebooks' | 'implementation-services' | 'professional-services' | 'saas' | 'software-programming-services' | 'standard' | 'training-services' | 'website-hosting'",
                ).describe(
                  'Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.',
                ),
                image_url: type(
                  type(
                    type('string.url')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .describe('A URL to an image.'),
                  ).or('null'),
                )
                  .or(
                    type('string').narrow(
                      (data, ctx) => [...data].length === 0 || ctx.mustBe('exactly 0 characters'),
                    ),
                  )
                  .describe(
                    'Image for this product. Included in the checkout and on some customer documents.',
                  ),
                custom_data: type(
                  type({})
                    .narrow((data) =>
                      Object.values(data).every((value) => type('unknown').allows(value)),
                    )
                    .describe('Your own structured key-value data.'),
                )
                  .or('null')
                  .describe('Your own structured key-value data.'),
                status: type("'active' | 'archived'").describe(
                  'Whether this entity can be used in Paddle.',
                ),
                import_meta: type(
                  type({
                    'external_id?': type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                        )
                        .describe(
                          'Reference or identifier for this entity from the provider where it was imported from.',
                        ),
                    ).or('null'),
                    imported_from: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                      )
                      .describe(
                        'Name of the platform or provider where this entity was imported from.',
                      ),
                  }).describe(
                    'Import information for this entity. `null` if this entity is not imported.',
                  ),
                )
                  .or('null')
                  .describe(
                    'Import information for this entity. `null` if this entity is not imported.',
                  ),
                created_at: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
                ),
                updated_at: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
                ),
              }).describe(
                'Related product entity for this transaction line item price. Reflects the entity at the time it was added to the transaction.',
              ),
              id: type('string')
                .and(/^txnitm_[a-z\d]{26}$/)
                .describe(
                  'Unique Paddle ID for this transaction item, prefixed with `txnitm_`. Used when working with [adjustments](https://developer.paddle.com/build/transactions/create-transaction-adjustments).',
                ),
            }),
          )
            .array()
            .describe(
              'Information about line items for this transaction. Different from transaction `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
            ),
        }).describe(
          'Calculated totals for a transaction, including proration, discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction.',
        ),
        payments: type(
          type({
            payment_attempt_id: type('string').describe('UUID for this payment attempt.'),
            stored_payment_method_id: type('string').describe(
              'UUID for the stored payment method used for this payment attempt. Deprecated - use `payment_method_id` instead.',
            ),
            payment_method_id: type(
              type('string')
                .and(/^paymtd_[a-z\d]{26}$/)
                .describe(
                  'Unique Paddle ID for this payment method entity, prefixed with `paymtd_`.',
                ),
            )
              .or('null')
              .describe(
                'Paddle ID of the payment method used for this payment attempt, prefixed with `paymtd_`.',
              ),
            amount: type('string').describe(
              'Amount for collection in the lowest denomination of a currency (e.g. cents for USD).',
            ),
            status: type(
              "'authorized' | 'authorized_flagged' | 'canceled' | 'captured' | 'error' | 'action_required' | 'pending_no_action_required' | 'created' | 'unknown' | 'dropped'",
            ).describe('Status of this payment attempt.'),
            error_code: type(
              type
                .enumerated(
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
                )
                .describe(
                  'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
                ),
            )
              .or('null')
              .describe(
                'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
              ),
            method_details: type({
              type: type
                .enumerated(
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
                )
                .describe('Type of payment method used for this payment attempt.'),
              underlying_details: type(
                type({
                  korea_local: type(
                    type({
                      type: type
                        .enumerated(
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
                        )
                        .describe(
                          'Type of Korean payment method used to pay. Deprecated - use top-level type objects instead.',
                        ),
                    }).describe(
                      'Information about the Korean payment method used to pay. `null` unless the type is `korea_local`. Deprecated - use top-level type objects instead.',
                    ),
                  ).or('null'),
                }).describe(
                  'Information about the underlying payment method used to pay. Populated for payment methods that offer multiple payment options, like `korea_local`. Deprecated - use top-level type objects instead.',
                ),
              ).or('null'),
              south_korea_local_card: type(
                type({
                  'type?': type
                    .enumerated(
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
                    )
                    .describe('Type of Korean credit or debit card used to pay.'),
                  'last4?': type('string').describe('Last four digits of the card used to pay.'),
                }).describe('Information about the Korean credit or debit card used to pay.'),
              )
                .or('null')
                .describe(
                  'Information about the Korean credit or debit card used to pay. `null` unless `type` is `south_korea_local_card`.',
                ),
              card: type(
                type({
                  type: type(
                    "'american_express' | 'diners_club' | 'discover' | 'jcb' | 'mada' | 'maestro' | 'mastercard' | 'union_pay' | 'unknown' | 'visa'",
                  ).describe('Type of credit or debit card used to pay.'),
                  last4: type('string').describe('Last four digits of the card used to pay.'),
                  expiry_month: type('number.integer').describe(
                    'Month of the expiry date of the card used to pay.',
                  ),
                  expiry_year: type('number.integer').describe(
                    'Year of the expiry date of the card used to pay.',
                  ),
                  cardholder_name: type('string').describe('The name on the card used to pay.'),
                }).describe('Card metadata'),
              )
                .or('null')
                .describe(
                  'Information about the credit or debit card used to pay. `null` unless `type` is `card`.',
                ),
              paypal: type(
                type({
                  email: type('string').describe(
                    'Email address associated with the PayPal account.',
                  ),
                  reference: type('string | null').describe(
                    'PayPal billing agreement identifier. Only populated for subscription payments where a billing agreement was created between the customer and PayPal. `null` for one-off PayPal payments.',
                  ),
                }).describe('PayPal payment attempt metadata'),
              )
                .or('null')
                .describe(
                  'Information about the PayPal account used to pay. `null` unless `type` is `paypal`.',
                ),
            }).describe('Information about the payment method used for a payment attempt.'),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
            ),
            captured_at: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC 3339 datetime string.'),
            )
              .or('null')
              .describe(
                'RFC 3339 datetime string of when this payment was captured. `null` if `status` is not `captured`.',
              ),
          }),
        )
          .array()
          .describe(
            'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
          ),
        checkout: type(
          type({
            url: type('string | null').describe(
              'Paddle Checkout URL for this transaction, composed of the URL passed in the request or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
            ),
          }).describe(
            'Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.',
          ),
        )
          .or('null')
          .describe(
            'Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.',
          ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
        ),
        billed_at: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('RFC 3339 datetime string.'),
        )
          .or('null')
          .describe(
            "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
          ),
        revised_at: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('RFC 3339 datetime string.'),
        )
          .or('null')
          .describe(
            'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
          ),
      }).describe('New or changed entity.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
