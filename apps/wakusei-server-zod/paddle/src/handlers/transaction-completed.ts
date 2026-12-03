import { os } from '@orpc/server'
import * as z from 'zod'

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
            .regex(/^txn_[a-z\d]{26}$/)
            .meta({
              description: 'Unique Paddle ID for this transaction entity, prefixed with `txn_`.',
              examples: ['txn_01h04vsbhqc62t8hmd4z3b578c'],
            }),
          status: z
            .enum(['draft', 'ready', 'billed', 'paid', 'completed', 'canceled', 'past_due'])
            .meta({
              description:
                'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
            }),
          customer_id: z
            .union([
              z
                .string()
                .regex(/^ctm_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
                  examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
                }),
              z.null(),
            ])
            .meta({
              description:
                'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
            }),
          address_id: z
            .union([
              z
                .string()
                .regex(/^add_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this address entity, prefixed with `add_`.',
                  examples: ['add_01gm302t81w94gyjpjpqypkzkf'],
                }),
              z.null(),
            ])
            .meta({
              description:
                'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
            }),
          business_id: z
            .union([
              z
                .string()
                .regex(/^biz_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this business entity, prefixed with `biz_`.',
                  examples: ['biz_01grrebrzaee2qj2fqqhmcyzaj'],
                }),
              z.null(),
            ])
            .meta({
              description:
                'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
            }),
          custom_data: z
            .union([
              z
                .looseObject({})
                .refine((val) =>
                  Object.values(val).every((value) => z.any().safeParse(value).success),
                )
                .meta({
                  description: 'Your own structured key-value data.',
                  examples: [{ customer_reference_id: 'abcd1234' }],
                }),
              z.null(),
            ])
            .meta({ description: 'Your own structured key-value data.' }),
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
              description:
                'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
            }),
          origin: z
            .enum([
              'api',
              'subscription_charge',
              'subscription_payment_method_change',
              'subscription_recurring',
              'subscription_update',
              'web',
            ])
            .meta({ description: 'Describes how this transaction was created.' }),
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
              description:
                'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
            }),
          invoice_id: z
            .union([z.string(), z.null()])
            .meta({
              description:
                'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
              examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
              deprecated: true,
            }),
          invoice_number: z
            .union([z.string(), z.null()])
            .meta({
              description:
                'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
              examples: ['123-45678'],
            }),
          collection_mode: z
            .enum(['automatic', 'manual'])
            .meta({
              description:
                'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
            }),
          discount_id: z
            .union([
              z
                .string()
                .regex(/^dsc_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this discount, prefixed with `dsc_`.',
                  examples: ['dsc_01gv5kpg05xp104ek2fmgjwttf'],
                }),
              z.null(),
            ])
            .meta({
              description:
                'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
            }),
          billing_details: z
            .union([
              z
                .object({
                  enable_checkout: z
                    .boolean()
                    .default(false)
                    .meta({
                      description:
                        'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
                    }),
                  purchase_order_number: z
                    .string()
                    .max(100)
                    .meta({
                      description: 'Customer purchase order number. Appears on invoice documents.',
                    }),
                  additional_information: z
                    .union([z.string(), z.null()])
                    .meta({
                      description:
                        'Notes or other information to include on this invoice. Appears on invoice documents.',
                    }),
                  payment_terms: z
                    .object({
                      interval: z
                        .enum(['day', 'week', 'month', 'year'])
                        .meta({ description: 'Unit of time.' }),
                      frequency: z.int().min(1).meta({ description: 'Amount of time.' }),
                    })
                    .meta({
                      description:
                        'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
                    }),
                })
                .meta({
                  description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
                }),
              z.null(),
            ])
            .meta({
              description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
            }),
          billing_period: z
            .union([
              z.object({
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
              }),
              z.null(),
            ])
            .meta({
              description:
                'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
            }),
          items: z
            .array(
              z.object({
                price: z
                  .object({
                    id: z
                      .string()
                      .regex(/^pri_[a-z\d]{26}$/)
                      .meta({
                        description: 'Unique Paddle ID for this price, prefixed with `pri_`.',
                        examples: ['pri_01gsz8z1q1n00f12qt82y31smh'],
                      }),
                    product_id: z
                      .string()
                      .regex(/^pro_[a-z\d]{26}$/)
                      .meta({
                        description:
                          'Paddle ID for the product that this price is for, prefixed with `pro_`.',
                        examples: ['pro_01gsz97mq9pa4fkyy0wqenepkz'],
                      }),
                    description: z
                      .string()
                      .min(2)
                      .max(500)
                      .meta({
                        description:
                          'Internal description for this price, not shown to customers. Typically notes for your team.',
                      }),
                    type: z
                      .enum(['custom', 'standard'])
                      .default('standard')
                      .meta({
                        description:
                          'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
                      }),
                    name: z.union([
                      z
                        .string()
                        .min(1)
                        .max(150)
                        .meta({
                          description:
                            'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
                        }),
                      z.null(),
                    ]),
                    billing_cycle: z
                      .union([
                        z.object({
                          interval: z
                            .enum(['day', 'week', 'month', 'year'])
                            .meta({ description: 'Unit of time.' }),
                          frequency: z.int().min(1).meta({ description: 'Amount of time.' }),
                        }),
                        z.null(),
                      ])
                      .meta({
                        description:
                          'How often this price should be charged. `null` if price is non-recurring (one-time).',
                      }),
                    trial_period: z
                      .union([
                        z.object({
                          interval: z
                            .enum(['day', 'week', 'month', 'year'])
                            .meta({ description: 'Unit of time.' }),
                          frequency: z.int().min(1).meta({ description: 'Amount of time.' }),
                          requires_payment_method: z
                            .boolean()
                            .default(true)
                            .meta({
                              description:
                                'Whether this price requires a payment method (`true`) or not (`false`) when trialing. If `false`, customers can sign up for subscription without entering their payment details, often referred to as a "cardless trial."',
                            }),
                          unit_price: z
                            .union([
                              z
                                .object({
                                  amount: z
                                    .string()
                                    .meta({
                                      description:
                                        'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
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
                                      description: 'Supported three-letter ISO 4217 currency code.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'A representation of monetary value unformatted in the lowest denomination with optional currency code.',
                                }),
                              z.null(),
                            ])
                            .meta({
                              description:
                                'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
                            })
                            .exactOptional(),
                          unit_price_overrides: z
                            .array(
                              z
                                .strictObject({
                                  country_codes: z
                                    .array(
                                      z.xor([
                                        z
                                          .enum([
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
                                          ])
                                          .meta({
                                            description:
                                              "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                                          }),
                                        z
                                          .enum([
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
                                          ])
                                          .meta({
                                            description:
                                              "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                                          }),
                                      ]),
                                    )
                                    .min(1)
                                    .refine((val) => new Set(val).size === val.length)
                                    .meta({
                                      description:
                                        'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
                                    }),
                                  unit_price: z
                                    .object({
                                      amount: z
                                        .string()
                                        .meta({
                                          description:
                                            'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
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
                                          description:
                                            'Supported three-letter ISO 4217 currency code.',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'Override price. This price applies to customers located in the countries for this unit price override.',
                                    }),
                                })
                                .meta({
                                  description:
                                    'Override price for the trial period. Customers located in the listed countries are charged the override price during the trial.',
                                }),
                            )
                            .max(250)
                            .meta({
                              description:
                                'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
                            })
                            .exactOptional(),
                        }),
                        z.null(),
                      ])
                      .meta({
                        description:
                          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
                      }),
                    tax_mode: z
                      .enum(['account_setting', 'external', 'internal', 'location'])
                      .default('account_setting')
                      .meta({ description: 'How tax is calculated for this price.' }),
                    unit_price: z
                      .object({
                        amount: z
                          .string()
                          .meta({
                            description:
                              'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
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
                      })
                      .meta({
                        description:
                          'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
                      }),
                    unit_price_overrides: z
                      .array(
                        z.strictObject({
                          country_codes: z
                            .array(
                              z.xor([
                                z
                                  .enum([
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
                                  ])
                                  .meta({
                                    description:
                                      "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                                  }),
                                z
                                  .enum([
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
                                  ])
                                  .meta({
                                    description:
                                      "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                                  }),
                              ]),
                            )
                            .min(1)
                            .refine((val) => new Set(val).size === val.length)
                            .meta({
                              description:
                                'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
                            }),
                          unit_price: z
                            .object({
                              amount: z
                                .string()
                                .meta({
                                  description:
                                    'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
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
                                  description: 'Supported three-letter ISO 4217 currency code.',
                                }),
                            })
                            .meta({
                              description:
                                'Override price. This price applies to customers located in the countries for this unit price override.',
                            }),
                        }),
                      )
                      .max(250)
                      .meta({
                        description:
                          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
                      }),
                    quantity: z
                      .object({
                        minimum: z
                          .int()
                          .min(1)
                          .max(999999999)
                          .default(1)
                          .meta({
                            description:
                              'Minimum quantity of the product related to this price that can be bought. Required if `maximum` set.',
                            examples: [1],
                          }),
                        maximum: z
                          .int()
                          .min(1)
                          .max(999999999)
                          .default(100)
                          .meta({
                            description:
                              'Maximum quantity of the product related to this price that can be bought. Required if `minimum` set. Must be greater than or equal to the `minimum` value.',
                            examples: [100],
                          }),
                      })
                      .meta({
                        description:
                          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
                        examples: [{ minimum: 1, maximum: 100 }],
                      }),
                    status: z
                      .enum(['active', 'archived'])
                      .default('active')
                      .meta({ description: 'Whether this entity can be used in Paddle.' }),
                    custom_data: z
                      .union([
                        z
                          .looseObject({})
                          .refine((val) =>
                            Object.values(val).every((value) => z.any().safeParse(value).success),
                          )
                          .meta({
                            description: 'Your own structured key-value data.',
                            examples: [{ customer_reference_id: 'abcd1234' }],
                          }),
                        z.null(),
                      ])
                      .meta({ description: 'Your own structured key-value data.' }),
                    import_meta: z
                      .union([
                        z
                          .object({
                            external_id: z
                              .union([
                                z
                                  .string()
                                  .min(1)
                                  .max(200)
                                  .meta({
                                    description:
                                      'Reference or identifier for this entity from the provider where it was imported from.',
                                    examples: ['9b95b0b8-e10f-441a-862e-1936a6d818ab'],
                                  }),
                                z.null(),
                              ])
                              .exactOptional(),
                            imported_from: z
                              .string()
                              .min(1)
                              .max(200)
                              .meta({
                                description:
                                  'Name of the platform or provider where this entity was imported from.',
                                examples: ['paddle_classic'],
                              }),
                          })
                          .meta({
                            description:
                              'Import information for this entity. `null` if this entity is not imported.',
                          }),
                        z.null(),
                      ])
                      .meta({
                        description:
                          'Import information for this entity. `null` if this entity is not imported.',
                      }),
                    created_at: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
                        examples: ['2024-10-12T07:20:50.52Z'],
                      }),
                    updated_at: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
                        examples: ['2024-10-13T07:20:50.52Z'],
                      }),
                  })
                  .meta({ description: 'Represents a price entity.' }),
                quantity: z
                  .int()
                  .meta({ description: 'Quantity of this item on the transaction.' }),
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
                  .meta({
                    description:
                      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
                  }),
              }),
            )
            .min(1)
            .max(100)
            .meta({
              description:
                'List of items on this transaction. For calculated totals, use `details.line_items`.',
            }),
          details: z
            .object({
              tax_rates_used: z
                .array(
                  z.object({
                    tax_rate: z
                      .string()
                      .meta({
                        description: 'Rate used to calculate tax for this transaction.',
                        examples: ['0.2'],
                      }),
                    totals: z
                      .object({
                        subtotal: z
                          .string()
                          .meta({
                            description:
                              'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                            examples: ['15000'],
                          }),
                        discount: z
                          .string()
                          .meta({
                            description:
                              'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                            examples: ['0'],
                          }),
                        tax: z
                          .string()
                          .meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
                        total: z
                          .string()
                          .meta({
                            description: 'Total after discount and tax.',
                            examples: ['16500'],
                          }),
                      })
                      .meta({
                        description: 'Calculated totals for the tax applied to this transaction.',
                      }),
                  }),
                )
                .meta({ description: 'List of tax rates applied for this transaction.' }),
              totals: z
                .object({
                  subtotal: z
                    .string()
                    .meta({
                      description:
                        'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                      examples: ['15000'],
                    }),
                  discount: z
                    .string()
                    .meta({
                      description:
                        'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                      examples: ['0'],
                    }),
                  tax: z
                    .string()
                    .meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
                  total: z
                    .string()
                    .meta({ description: 'Total after discount and tax.', examples: ['16500'] }),
                  credit: z
                    .string()
                    .meta({
                      description:
                        "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
                      examples: ['0'],
                    }),
                  credit_to_balance: z
                    .string()
                    .meta({
                      description:
                        'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
                      examples: ['0'],
                    }),
                  balance: z
                    .string()
                    .meta({
                      description: 'Total due on a transaction after credits and any payments.',
                      examples: ['16500'],
                    }),
                  grand_total: z
                    .string()
                    .meta({
                      description:
                        'Total due on a transaction after credits but before any payments.',
                      examples: ['16500'],
                    }),
                  grand_total_tax: z
                    .string()
                    .meta({
                      description:
                        'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
                      examples: ['83'],
                    }),
                  fee: z
                    .union([z.string(), z.null()])
                    .meta({
                      description:
                        'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
                      examples: ['825'],
                    }),
                  earnings: z
                    .union([z.string(), z.null()])
                    .meta({
                      description:
                        'Total earnings for this transaction. This is the total minus the Paddle fee. `null` until the transaction is `completed` and the fee is processed.',
                      examples: ['15675'],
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
                      description:
                        'Three-letter ISO 4217 currency code of the currency used for this transaction.',
                    }),
                })
                .meta({
                  description:
                    'Breakdown of the total for a transaction. These numbers can be negative when dealing with subscription updates that result in credit.',
                }),
              adjusted_totals: z
                .object({
                  subtotal: z
                    .string()
                    .meta({
                      description:
                        'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                      examples: ['15000'],
                    }),
                  tax: z
                    .string()
                    .meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
                  total: z.string().meta({ description: 'Total after tax.', examples: ['16500'] }),
                  grand_total: z
                    .string()
                    .meta({
                      description: 'Total due after credits but before any payments.',
                      examples: ['16500'],
                    }),
                  grand_total_tax: z
                    .string()
                    .meta({
                      description:
                        'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
                      examples: ['83'],
                    }),
                  fee: z
                    .union([z.string(), z.null()])
                    .meta({
                      description:
                        'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
                      examples: ['825'],
                    }),
                  retained_fee: z
                    .string()
                    .meta({
                      description: 'Total Paddle fees retained for this adjustment.',
                      examples: ['300'],
                    }),
                  earnings: z
                    .union([z.string(), z.null()])
                    .meta({
                      description:
                        'Total earnings for this transaction. This is the total minus the fee.\n`null` until the transaction is `completed` and the fee is processed.',
                      examples: ['15675'],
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
                      description:
                        'Three-letter ISO 4217 currency code of the currency used for this transaction.',
                    }),
                })
                .meta({
                  description: 'Breakdown of the totals for a transaction after adjustments.',
                }),
              payout_totals: z
                .union([
                  z
                    .object({
                      subtotal: z
                        .string()
                        .meta({ description: 'Total before tax and fees.', examples: ['15000'] }),
                      discount: z
                        .string()
                        .meta({
                          description:
                            'Total discount as a result of any discounts applied.\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                          examples: ['0'],
                        }),
                      tax: z
                        .string()
                        .meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
                      total: z
                        .string()
                        .meta({ description: 'Total after tax.', examples: ['16500'] }),
                      credit: z
                        .string()
                        .meta({
                          description:
                            "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
                          examples: ['0'],
                        }),
                      credit_to_balance: z
                        .string()
                        .meta({
                          description:
                            'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
                          examples: ['0'],
                        }),
                      balance: z
                        .string()
                        .meta({
                          description: 'Total due on a transaction after credits and any payments.',
                          examples: ['16500'],
                        }),
                      grand_total: z
                        .string()
                        .meta({
                          description:
                            'Total due on a transaction after credits but before any payments.',
                          examples: ['16500'],
                        }),
                      grand_total_tax: z
                        .string()
                        .meta({
                          description:
                            'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
                          examples: ['83'],
                        }),
                      fee: z
                        .string()
                        .meta({
                          description: 'Total fee taken by Paddle for this payout.',
                          examples: ['825'],
                        }),
                      earnings: z
                        .string()
                        .meta({
                          description:
                            'Total earnings for this payout. This is the subtotal minus the Paddle fee.',
                          examples: ['15675'],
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
                      exchange_rate: z
                        .string()
                        .default('1')
                        .meta({
                          description:
                            'Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.',
                          examples: ['1.0513135'],
                        }),
                      fee_rate: z
                        .string()
                        .meta({
                          description: 'Paddle fee rate that was applied to this transaction.',
                          examples: ['0.05'],
                        }),
                    })
                    .meta({
                      description:
                        'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
                    }),
                  z.null(),
                ])
                .meta({
                  description:
                    'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
                }),
              adjusted_payout_totals: z
                .union([
                  z
                    .object({
                      subtotal: z
                        .string()
                        .meta({ description: 'Total before tax and fees.', examples: ['15000'] }),
                      tax: z
                        .string()
                        .meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
                      total: z
                        .string()
                        .meta({ description: 'Total after tax.', examples: ['16500'] }),
                      fee: z
                        .string()
                        .meta({
                          description: 'Total fee taken by Paddle for this payout.',
                          examples: ['825'],
                        }),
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
                              z
                                .object({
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
                                })
                                .meta({
                                  description:
                                    'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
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
                            'Details of any chargeback fees incurred for this transaction.',
                        }),
                      earnings: z
                        .string()
                        .meta({
                          description:
                            'Total earnings for this payout. This is the subtotal minus the fee.',
                          examples: ['15675'],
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
                      exchange_rate: z
                        .string()
                        .meta({
                          description:
                            'Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.',
                          examples: ['1.0513135'],
                        }),
                    })
                    .meta({
                      description:
                        'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
                    }),
                  z.null(),
                ])
                .meta({
                  description:
                    'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
                }),
              line_items: z
                .array(
                  z.object({
                    price_id: z
                      .string()
                      .regex(/^pri_[a-z\d]{26}$/)
                      .meta({
                        description:
                          'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.',
                        examples: ['pri_01gsz8z1q1n00f12qt82y31smh'],
                      }),
                    quantity: z
                      .int()
                      .meta({ description: 'Quantity of this transaction line item.' }),
                    proration: z
                      .union([
                        z
                          .object({
                            rate: z
                              .string()
                              .meta({ description: 'Rate used to calculate proration.' }),
                            billing_period: z
                              .object({
                                starts_at: z.iso
                                  .datetime({ offset: true })
                                  .meta({
                                    description:
                                      'RFC 3339 datetime string of when this period starts.',
                                    examples: ['2024-10-12T07:20:50.52Z'],
                                  }),
                                ends_at: z.iso
                                  .datetime({ offset: true })
                                  .meta({
                                    description:
                                      'RFC 3339 datetime string of when this period ends.',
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
                      .meta({
                        description:
                          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
                      }),
                    tax_rate: z
                      .string()
                      .meta({
                        description: 'Rate used to calculate tax for this transaction line item.',
                        examples: ['0.2'],
                      }),
                    unit_totals: z
                      .object({
                        subtotal: z
                          .string()
                          .meta({
                            description:
                              'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                            examples: ['15000'],
                          }),
                        discount: z
                          .string()
                          .meta({
                            description:
                              'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                            examples: ['0'],
                          }),
                        tax: z
                          .string()
                          .meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
                        total: z
                          .string()
                          .meta({
                            description: 'Total after discount and tax.',
                            examples: ['16500'],
                          }),
                      })
                      .meta({
                        description:
                          'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
                      }),
                    totals: z
                      .object({
                        subtotal: z
                          .string()
                          .meta({
                            description:
                              'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
                            examples: ['15000'],
                          }),
                        discount: z
                          .string()
                          .meta({
                            description:
                              'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
                            examples: ['0'],
                          }),
                        tax: z
                          .string()
                          .meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
                        total: z
                          .string()
                          .meta({
                            description: 'Total after discount and tax.',
                            examples: ['16500'],
                          }),
                      })
                      .meta({
                        description:
                          'Breakdown of a charge in the lowest denomination of a currency (e.g. cents for USD).',
                      }),
                    product: z
                      .object({
                        id: z
                          .string()
                          .regex(/^pro_[a-z\d]{26}$/)
                          .meta({
                            description: 'Unique Paddle ID for this product, prefixed with `pro_`.',
                            examples: ['pro_01gsz97mq9pa4fkyy0wqenepkz'],
                          }),
                        name: z
                          .string()
                          .min(1)
                          .max(200)
                          .meta({ description: 'Name of this product.' }),
                        description: z
                          .union([z.string(), z.null()])
                          .meta({ description: 'Short description for this product.' }),
                        type: z
                          .enum(['custom', 'standard'])
                          .default('standard')
                          .meta({
                            description:
                              'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
                          }),
                        tax_category: z
                          .enum([
                            'digital-goods',
                            'ebooks',
                            'implementation-services',
                            'professional-services',
                            'saas',
                            'software-programming-services',
                            'standard',
                            'training-services',
                            'website-hosting',
                          ])
                          .meta({
                            description:
                              'Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.',
                          }),
                        image_url: z
                          .union([
                            z.url().min(1).meta({ description: 'A URL to an image.' }),
                            z.null(),
                            z.string().length(0),
                          ])
                          .meta({
                            description:
                              'Image for this product. Included in the checkout and on some customer documents.',
                          }),
                        custom_data: z
                          .union([
                            z
                              .looseObject({})
                              .refine((val) =>
                                Object.values(val).every(
                                  (value) => z.any().safeParse(value).success,
                                ),
                              )
                              .meta({
                                description: 'Your own structured key-value data.',
                                examples: [{ customer_reference_id: 'abcd1234' }],
                              }),
                            z.null(),
                          ])
                          .meta({ description: 'Your own structured key-value data.' }),
                        status: z
                          .enum(['active', 'archived'])
                          .default('active')
                          .meta({ description: 'Whether this entity can be used in Paddle.' }),
                        import_meta: z
                          .union([
                            z
                              .object({
                                external_id: z
                                  .union([
                                    z
                                      .string()
                                      .min(1)
                                      .max(200)
                                      .meta({
                                        description:
                                          'Reference or identifier for this entity from the provider where it was imported from.',
                                        examples: ['9b95b0b8-e10f-441a-862e-1936a6d818ab'],
                                      }),
                                    z.null(),
                                  ])
                                  .exactOptional(),
                                imported_from: z
                                  .string()
                                  .min(1)
                                  .max(200)
                                  .meta({
                                    description:
                                      'Name of the platform or provider where this entity was imported from.',
                                    examples: ['paddle_classic'],
                                  }),
                              })
                              .meta({
                                description:
                                  'Import information for this entity. `null` if this entity is not imported.',
                              }),
                            z.null(),
                          ])
                          .meta({
                            description:
                              'Import information for this entity. `null` if this entity is not imported.',
                          }),
                        created_at: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
                            examples: ['2024-10-12T07:20:50.52Z'],
                          }),
                        updated_at: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
                            examples: ['2024-10-13T07:20:50.52Z'],
                          }),
                      })
                      .meta({
                        description:
                          'Related product entity for this transaction line item price. Reflects the entity at the time it was added to the transaction.',
                      }),
                    id: z
                      .string()
                      .regex(/^txnitm_[a-z\d]{26}$/)
                      .meta({
                        description:
                          'Unique Paddle ID for this transaction item, prefixed with `txnitm_`. Used when working with [adjustments](https://developer.paddle.com/build/transactions/create-transaction-adjustments).',
                        examples: ['txnitm_01gm302t81w94gyjpjpqypkzkf'],
                      }),
                  }),
                )
                .meta({
                  description:
                    'Information about line items for this transaction. Different from transaction `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
                }),
            })
            .meta({
              description:
                'Calculated totals for a transaction, including proration, discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction.',
            }),
          payments: z
            .array(
              z.object({
                payment_attempt_id: z
                  .string()
                  .meta({
                    description: 'UUID for this payment attempt.',
                    examples: ['497f776b-851d-4ebf-89ab-8ba0f75d2d6a'],
                  }),
                stored_payment_method_id: z
                  .string()
                  .meta({
                    description:
                      'UUID for the stored payment method used for this payment attempt. Deprecated - use `payment_method_id` instead.',
                    examples: ['7636e781-3969-49f4-9c77-8226232e28a6'],
                    deprecated: true,
                  }),
                payment_method_id: z
                  .union([
                    z
                      .string()
                      .regex(/^paymtd_[a-z\d]{26}$/)
                      .meta({
                        description:
                          'Unique Paddle ID for this payment method entity, prefixed with `paymtd_`.',
                        examples: ['paymtd_01hkm9xwqpbbpr1ksmvg3sx3v1'],
                      }),
                    z.null(),
                  ])
                  .meta({
                    description:
                      'Paddle ID of the payment method used for this payment attempt, prefixed with `paymtd_`.',
                  }),
                amount: z
                  .string()
                  .meta({
                    description:
                      'Amount for collection in the lowest denomination of a currency (e.g. cents for USD).',
                    examples: ['1050'],
                  }),
                status: z
                  .enum([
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
                  ])
                  .meta({ description: 'Status of this payment attempt.' }),
                error_code: z
                  .union([
                    z
                      .enum([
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
                      ])
                      .meta({
                        description:
                          'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
                      }),
                    z.null(),
                  ])
                  .meta({
                    description:
                      'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
                  }),
                method_details: z
                  .object({
                    type: z
                      .enum([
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
                      ])
                      .meta({
                        description: 'Type of payment method used for this payment attempt.',
                      }),
                    underlying_details: z
                      .union([
                        z
                          .object({
                            korea_local: z.union([
                              z
                                .object({
                                  type: z
                                    .enum([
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
                                    ])
                                    .meta({
                                      description:
                                        'Type of Korean payment method used to pay. Deprecated - use top-level type objects instead.',
                                      deprecated: true,
                                    }),
                                })
                                .meta({
                                  description:
                                    'Information about the Korean payment method used to pay. `null` unless the type is `korea_local`. Deprecated - use top-level type objects instead.',
                                  deprecated: true,
                                }),
                              z.null(),
                            ]),
                          })
                          .meta({
                            description:
                              'Information about the underlying payment method used to pay. Populated for payment methods that offer multiple payment options, like `korea_local`. Deprecated - use top-level type objects instead.',
                            deprecated: true,
                          }),
                        z.null(),
                      ])
                      .meta({ deprecated: true }),
                    south_korea_local_card: z
                      .union([
                        z
                          .object({
                            type: z
                              .enum([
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
                              ])
                              .meta({
                                description: 'Type of Korean credit or debit card used to pay.',
                              })
                              .exactOptional(),
                            last4: z
                              .string()
                              .meta({
                                description: 'Last four digits of the card used to pay.',
                                examples: ['4242'],
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Information about the Korean credit or debit card used to pay.',
                          }),
                        z.null(),
                      ])
                      .meta({
                        description:
                          'Information about the Korean credit or debit card used to pay. `null` unless `type` is `south_korea_local_card`.',
                      }),
                    card: z
                      .union([
                        z
                          .object({
                            type: z
                              .enum([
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
                              ])
                              .meta({ description: 'Type of credit or debit card used to pay.' }),
                            last4: z
                              .string()
                              .meta({
                                description: 'Last four digits of the card used to pay.',
                                examples: ['4242'],
                              }),
                            expiry_month: z
                              .int()
                              .meta({
                                description: 'Month of the expiry date of the card used to pay.',
                                examples: [12],
                              }),
                            expiry_year: z
                              .int()
                              .meta({
                                description: 'Year of the expiry date of the card used to pay.',
                                examples: [2028],
                              }),
                            cardholder_name: z
                              .string()
                              .meta({ description: 'The name on the card used to pay.' }),
                          })
                          .meta({ description: 'Card metadata' }),
                        z.null(),
                      ])
                      .meta({
                        description:
                          'Information about the credit or debit card used to pay. `null` unless `type` is `card`.',
                      }),
                    paypal: z
                      .union([
                        z
                          .object({
                            email: z
                              .string()
                              .meta({
                                description: 'Email address associated with the PayPal account.',
                                examples: ['john.doe@example.com'],
                              }),
                            reference: z
                              .union([z.string(), z.null()])
                              .meta({
                                description:
                                  'PayPal billing agreement identifier. Only populated for subscription payments where a billing agreement was created between the customer and PayPal. `null` for one-off PayPal payments.',
                              }),
                          })
                          .meta({ description: 'PayPal payment attempt metadata' }),
                        z.null(),
                      ])
                      .meta({
                        description:
                          'Information about the PayPal account used to pay. `null` unless `type` is `paypal`.',
                      }),
                  })
                  .meta({
                    description: 'Information about the payment method used for a payment attempt.',
                  }),
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
                    examples: ['2024-10-12T07:20:50.52Z'],
                  }),
                captured_at: z
                  .union([
                    z.iso
                      .datetime({ offset: true })
                      .meta({
                        description: 'RFC 3339 datetime string.',
                        examples: ['2024-10-12T07:20:50.52Z'],
                      }),
                    z.null(),
                  ])
                  .meta({
                    description:
                      'RFC 3339 datetime string of when this payment was captured. `null` if `status` is not `captured`.',
                  }),
              }),
            )
            .meta({
              description:
                'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
            }),
          checkout: z
            .union([
              z
                .object({
                  url: z
                    .union([z.string(), z.null()])
                    .meta({
                      description:
                        'Paddle Checkout URL for this transaction, composed of the URL passed in the request or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
                    }),
                })
                .meta({
                  description:
                    'Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.',
                }),
              z.null(),
            ])
            .meta({
              description:
                'Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.',
            }),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
              examples: ['2024-10-12T07:20:50.52Z'],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
              examples: ['2024-10-13T07:20:50.52Z'],
            }),
          billed_at: z
            .union([
              z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string.',
                  examples: ['2024-10-12T07:20:50.52Z'],
                }),
              z.null(),
            ])
            .meta({
              description:
                "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
            }),
          revised_at: z
            .union([
              z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string.',
                  examples: ['2024-10-12T07:20:50.52Z'],
                }),
              z.null(),
            ])
            .meta({
              description:
                'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
            }),
        })
        .meta({ description: 'New or changed entity.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
