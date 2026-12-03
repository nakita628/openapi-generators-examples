import { os } from '@orpc/server'
import * as z from 'zod'

export const postReportUpdated = os
  .route({
    method: 'POST',
    path: '/report.updated',
    tags: ['Reports'],
    summary: 'report.updated',
    description: 'Occurs when an report is updated.',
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
        .xor([
          z
            .object({
              id: z
                .string()
                .regex(/^[a-z]{3,10}_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this report, prefixed with `rep_`',
                  examples: [
                    'txnitm_01gm302t81w94gyjpjpqypkzkf',
                    'txn_01h04vsbhqc62t8hmd4z3b578c',
                    'sub_01h04vsc0qhwtsbsxh3422wjs4',
                    'rep_01h9apkx1d320kpvvfyezr96k0',
                    'pro_01gsz97mq9pa4fkyy0wqenepkz',
                    'pri_01gsz8z1q1n00f12qt82y31smh',
                    'ntfset_01gt21c5pdx9q1e4mh1xrsjjn6',
                    'ntflog_01gyfq570sy1nsv2123sbs68kv',
                    'ntf_01ghbkd0frb9k95cnhwd1bxpvk',
                    'evt_01gks14ge726w50ch2tmaw2a1x',
                    'dsc_01gv5kpg05xp104ek2fmgjwttf',
                    'ctm_01grnn4zta5a1mf02jjze7y2ys',
                    'biz_01grrebrzaee2qj2fqqhmcyzaj',
                    'adjitm_01gw4rs4kex0prncwfne87ft8x',
                    'adj_01gya6twkp8y0tv1e19rsgst9m',
                    'add_01gm302t81w94gyjpjpqypkzkf',
                  ],
                }),
              status: z
                .enum(['pending', 'ready', 'failed', 'expired'])
                .default('pending')
                .meta({
                  description:
                    "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                }),
              rows: z
                .union([z.int(), z.null()])
                .meta({
                  description:
                    'Number of records in this report. `null` if the report is `pending`.',
                }),
              expires_at: z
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
                    'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                }),
              updated_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was last updated.',
                  examples: ['2024-10-13T07:20:50.52Z'],
                }),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was created.',
                  examples: ['2024-10-12T07:20:50.52Z'],
                }),
              type: z
                .enum(['adjustments', 'adjustment_line_items'])
                .meta({ description: 'Type of report to create.', examples: ['adjustments'] }),
              filters: z
                .array(
                  z
                    .object({
                      name: z
                        .enum(['action', 'currency_code', 'status', 'updated_at'])
                        .meta({ description: 'Field name to filter by.' }),
                      operator: z
                        .union([
                          z
                            .enum(['lt', 'gte'])
                            .meta({
                              description: 'Operator to use when filtering.',
                              examples: ['lt'],
                            }),
                          z.null(),
                        ])
                        .meta({
                          description:
                            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                        }),
                      value: z
                        .union([
                          z.array(
                            z
                              .enum(['pending_approval', 'approved', 'rejected', 'reversed'])
                              .meta({
                                description:
                                  "Status of this adjustment. Set automatically by Paddle.\n\nMost refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but some are automatically approved. For sandbox accounts, Paddle automatically approves refunds every ten minutes.\n\nCredit adjustments don't require approval from Paddle, so they're created as `approved`.",
                              }),
                          ),
                          z.array(
                            z
                              .enum([
                                'credit',
                                'refund',
                                'chargeback',
                                'chargeback_reverse',
                                'chargeback_warning',
                                'chargeback_warning_reverse',
                                'credit_reverse',
                              ])
                              .meta({
                                description: 'How this adjustment impacts the related transaction.',
                              }),
                          ),
                          z.iso
                            .datetime({ offset: true })
                            .meta({
                              description: 'RFC 3339 datetime string.',
                              examples: ['2024-10-12T07:20:50.52Z'],
                            }),
                          z.iso.date(),
                          z.array(z.string()),
                          z.string(),
                        ])
                        .meta({
                          description:
                            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                        }),
                    })
                    .meta({
                      description:
                        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                    }),
                )
                .max(10)
                .meta({
                  description:
                    'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                }),
            })
            .meta({ description: 'Report entity when working with adjustments reports.' }),
          z
            .object({
              id: z
                .string()
                .regex(/^[a-z]{3,10}_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this report, prefixed with `rep_`',
                  examples: [
                    'txnitm_01gm302t81w94gyjpjpqypkzkf',
                    'txn_01h04vsbhqc62t8hmd4z3b578c',
                    'sub_01h04vsc0qhwtsbsxh3422wjs4',
                    'rep_01h9apkx1d320kpvvfyezr96k0',
                    'pro_01gsz97mq9pa4fkyy0wqenepkz',
                    'pri_01gsz8z1q1n00f12qt82y31smh',
                    'ntfset_01gt21c5pdx9q1e4mh1xrsjjn6',
                    'ntflog_01gyfq570sy1nsv2123sbs68kv',
                    'ntf_01ghbkd0frb9k95cnhwd1bxpvk',
                    'evt_01gks14ge726w50ch2tmaw2a1x',
                    'dsc_01gv5kpg05xp104ek2fmgjwttf',
                    'ctm_01grnn4zta5a1mf02jjze7y2ys',
                    'biz_01grrebrzaee2qj2fqqhmcyzaj',
                    'adjitm_01gw4rs4kex0prncwfne87ft8x',
                    'adj_01gya6twkp8y0tv1e19rsgst9m',
                    'add_01gm302t81w94gyjpjpqypkzkf',
                  ],
                }),
              status: z
                .enum(['pending', 'ready', 'failed', 'expired'])
                .default('pending')
                .meta({
                  description:
                    "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                }),
              rows: z
                .union([z.int(), z.null()])
                .meta({
                  description:
                    'Number of records in this report. `null` if the report is `pending`.',
                }),
              expires_at: z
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
                    'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                }),
              updated_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was last updated.',
                  examples: ['2024-10-13T07:20:50.52Z'],
                }),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was created.',
                  examples: ['2024-10-12T07:20:50.52Z'],
                }),
              type: z
                .enum(['transactions', 'transaction_line_items'])
                .meta({ description: 'Type of report to create.', examples: ['transactions'] }),
              filters: z
                .array(
                  z.object({
                    name: z
                      .enum(['collection_mode', 'currency_code', 'origin', 'status', 'updated_at'])
                      .meta({ description: 'Field name to filter by.' }),
                    operator: z
                      .union([
                        z
                          .enum(['lt', 'gte'])
                          .meta({
                            description: 'Operator to use when filtering.',
                            examples: ['lt'],
                          }),
                        z.null(),
                      ])
                      .meta({
                        description:
                          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                      }),
                    value: z
                      .union([z.array(z.string()), z.string()])
                      .meta({
                        description:
                          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                      }),
                  }),
                )
                .max(10)
                .meta({
                  description:
                    'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                }),
            })
            .meta({ description: 'Report entity when working with transactions reports.' }),
          z
            .object({
              id: z
                .string()
                .regex(/^[a-z]{3,10}_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this report, prefixed with `rep_`',
                  examples: [
                    'txnitm_01gm302t81w94gyjpjpqypkzkf',
                    'txn_01h04vsbhqc62t8hmd4z3b578c',
                    'sub_01h04vsc0qhwtsbsxh3422wjs4',
                    'rep_01h9apkx1d320kpvvfyezr96k0',
                    'pro_01gsz97mq9pa4fkyy0wqenepkz',
                    'pri_01gsz8z1q1n00f12qt82y31smh',
                    'ntfset_01gt21c5pdx9q1e4mh1xrsjjn6',
                    'ntflog_01gyfq570sy1nsv2123sbs68kv',
                    'ntf_01ghbkd0frb9k95cnhwd1bxpvk',
                    'evt_01gks14ge726w50ch2tmaw2a1x',
                    'dsc_01gv5kpg05xp104ek2fmgjwttf',
                    'ctm_01grnn4zta5a1mf02jjze7y2ys',
                    'biz_01grrebrzaee2qj2fqqhmcyzaj',
                    'adjitm_01gw4rs4kex0prncwfne87ft8x',
                    'adj_01gya6twkp8y0tv1e19rsgst9m',
                    'add_01gm302t81w94gyjpjpqypkzkf',
                  ],
                }),
              status: z
                .enum(['pending', 'ready', 'failed', 'expired'])
                .default('pending')
                .meta({
                  description:
                    "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                }),
              rows: z
                .union([z.int(), z.null()])
                .meta({
                  description:
                    'Number of records in this report. `null` if the report is `pending`.',
                }),
              expires_at: z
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
                    'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                }),
              updated_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was last updated.',
                  examples: ['2024-10-13T07:20:50.52Z'],
                }),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was created.',
                  examples: ['2024-10-12T07:20:50.52Z'],
                }),
              type: z
                .literal('products_prices')
                .meta({ description: 'Type of report to create.', examples: ['products_prices'] }),
              filters: z
                .array(
                  z
                    .object({
                      name: z
                        .enum([
                          'product_status',
                          'price_status',
                          'product_type',
                          'price_type',
                          'product_updated_at',
                          'price_updated_at',
                        ])
                        .meta({ description: 'Field name to filter by.' }),
                      operator: z
                        .union([
                          z
                            .enum(['lt', 'gte'])
                            .meta({
                              description: 'Operator to use when filtering.',
                              examples: ['lt'],
                            }),
                          z.null(),
                        ])
                        .meta({
                          description:
                            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                        }),
                      value: z
                        .union([z.array(z.string()), z.string()])
                        .meta({ description: 'Value to filter by.' }),
                    })
                    .meta({ description: 'List of filters applied to this report.' }),
                )
                .max(10)
                .meta({
                  description:
                    'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                }),
            })
            .meta({
              description: 'Report entity when working with the products and prices report.',
            }),
          z
            .object({
              id: z
                .string()
                .regex(/^[a-z]{3,10}_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this report, prefixed with `rep_`',
                  examples: [
                    'txnitm_01gm302t81w94gyjpjpqypkzkf',
                    'txn_01h04vsbhqc62t8hmd4z3b578c',
                    'sub_01h04vsc0qhwtsbsxh3422wjs4',
                    'rep_01h9apkx1d320kpvvfyezr96k0',
                    'pro_01gsz97mq9pa4fkyy0wqenepkz',
                    'pri_01gsz8z1q1n00f12qt82y31smh',
                    'ntfset_01gt21c5pdx9q1e4mh1xrsjjn6',
                    'ntflog_01gyfq570sy1nsv2123sbs68kv',
                    'ntf_01ghbkd0frb9k95cnhwd1bxpvk',
                    'evt_01gks14ge726w50ch2tmaw2a1x',
                    'dsc_01gv5kpg05xp104ek2fmgjwttf',
                    'ctm_01grnn4zta5a1mf02jjze7y2ys',
                    'biz_01grrebrzaee2qj2fqqhmcyzaj',
                    'adjitm_01gw4rs4kex0prncwfne87ft8x',
                    'adj_01gya6twkp8y0tv1e19rsgst9m',
                    'add_01gm302t81w94gyjpjpqypkzkf',
                  ],
                }),
              status: z
                .enum(['pending', 'ready', 'failed', 'expired'])
                .default('pending')
                .meta({
                  description:
                    "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                }),
              rows: z
                .union([z.int(), z.null()])
                .meta({
                  description:
                    'Number of records in this report. `null` if the report is `pending`.',
                }),
              expires_at: z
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
                    'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                }),
              updated_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was last updated.',
                  examples: ['2024-10-13T07:20:50.52Z'],
                }),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was created.',
                  examples: ['2024-10-12T07:20:50.52Z'],
                }),
              type: z
                .literal('discounts')
                .meta({ description: 'Type of report to create.', examples: ['discounts'] }),
              filters: z
                .array(
                  z
                    .object({
                      name: z
                        .enum(['type', 'status', 'updated_at'])
                        .meta({ description: 'Field name to filter by.' }),
                      operator: z
                        .union([
                          z
                            .enum(['lt', 'gte'])
                            .meta({
                              description: 'Operator to use when filtering.',
                              examples: ['lt'],
                            }),
                          z.null(),
                        ])
                        .meta({
                          description:
                            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                        }),
                      value: z
                        .union([z.array(z.string()), z.string()])
                        .meta({
                          description:
                            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                        }),
                    })
                    .meta({ description: 'List of filters applied to this report.' }),
                )
                .max(10)
                .meta({
                  description:
                    'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                }),
            })
            .meta({ description: 'Report entity when working with the discounts report.' }),
          z
            .object({
              id: z
                .string()
                .regex(/^[a-z]{3,10}_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this report, prefixed with `rep_`',
                  examples: [
                    'txnitm_01gm302t81w94gyjpjpqypkzkf',
                    'txn_01h04vsbhqc62t8hmd4z3b578c',
                    'sub_01h04vsc0qhwtsbsxh3422wjs4',
                    'rep_01h9apkx1d320kpvvfyezr96k0',
                    'pro_01gsz97mq9pa4fkyy0wqenepkz',
                    'pri_01gsz8z1q1n00f12qt82y31smh',
                    'ntfset_01gt21c5pdx9q1e4mh1xrsjjn6',
                    'ntflog_01gyfq570sy1nsv2123sbs68kv',
                    'ntf_01ghbkd0frb9k95cnhwd1bxpvk',
                    'evt_01gks14ge726w50ch2tmaw2a1x',
                    'dsc_01gv5kpg05xp104ek2fmgjwttf',
                    'ctm_01grnn4zta5a1mf02jjze7y2ys',
                    'biz_01grrebrzaee2qj2fqqhmcyzaj',
                    'adjitm_01gw4rs4kex0prncwfne87ft8x',
                    'adj_01gya6twkp8y0tv1e19rsgst9m',
                    'add_01gm302t81w94gyjpjpqypkzkf',
                  ],
                }),
              status: z
                .enum(['pending', 'ready', 'failed', 'expired'])
                .default('pending')
                .meta({
                  description:
                    "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                }),
              rows: z
                .union([z.int(), z.null()])
                .meta({
                  description:
                    'Number of records in this report. `null` if the report is `pending`.',
                }),
              expires_at: z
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
                    'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                }),
              updated_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was last updated.',
                  examples: ['2024-10-13T07:20:50.52Z'],
                }),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was created.',
                  examples: ['2024-10-12T07:20:50.52Z'],
                }),
              type: z
                .literal('balance')
                .meta({
                  description: 'Type of report to create.',
                  examples: ['balance'],
                  deprecated: true,
                }),
              filters: z
                .array(
                  z
                    .object({
                      name: z
                        .literal('updated_at')
                        .meta({ description: 'Field name to filter by.' }),
                      operator: z
                        .union([
                          z
                            .enum(['lt', 'gte'])
                            .meta({
                              description: 'Operator to use when filtering.',
                              examples: ['lt'],
                            }),
                          z.null(),
                        ])
                        .meta({
                          description:
                            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                        }),
                      value: z
                        .union([z.array(z.string()), z.string()])
                        .meta({
                          description:
                            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                        }),
                    })
                    .meta({ description: 'List of filters applied to this report.' }),
                )
                .max(10)
                .meta({
                  description:
                    'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                }),
            })
            .meta({
              description: 'Report entity when working with the balance report. Deprecated.',
              deprecated: true,
            }),
          z
            .object({
              id: z
                .string()
                .regex(/^[a-z]{3,10}_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this report, prefixed with `rep_`',
                  examples: [
                    'txnitm_01gm302t81w94gyjpjpqypkzkf',
                    'txn_01h04vsbhqc62t8hmd4z3b578c',
                    'sub_01h04vsc0qhwtsbsxh3422wjs4',
                    'rep_01h9apkx1d320kpvvfyezr96k0',
                    'pro_01gsz97mq9pa4fkyy0wqenepkz',
                    'pri_01gsz8z1q1n00f12qt82y31smh',
                    'ntfset_01gt21c5pdx9q1e4mh1xrsjjn6',
                    'ntflog_01gyfq570sy1nsv2123sbs68kv',
                    'ntf_01ghbkd0frb9k95cnhwd1bxpvk',
                    'evt_01gks14ge726w50ch2tmaw2a1x',
                    'dsc_01gv5kpg05xp104ek2fmgjwttf',
                    'ctm_01grnn4zta5a1mf02jjze7y2ys',
                    'biz_01grrebrzaee2qj2fqqhmcyzaj',
                    'adjitm_01gw4rs4kex0prncwfne87ft8x',
                    'adj_01gya6twkp8y0tv1e19rsgst9m',
                    'add_01gm302t81w94gyjpjpqypkzkf',
                  ],
                }),
              status: z
                .enum(['pending', 'ready', 'failed', 'expired'])
                .default('pending')
                .meta({
                  description:
                    "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                }),
              rows: z
                .union([z.int(), z.null()])
                .meta({
                  description:
                    'Number of records in this report. `null` if the report is `pending`.',
                }),
              expires_at: z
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
                    'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                }),
              updated_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was last updated.',
                  examples: ['2024-10-13T07:20:50.52Z'],
                }),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was created.',
                  examples: ['2024-10-12T07:20:50.52Z'],
                }),
              type: z
                .literal('payout_reconciliation')
                .meta({
                  description: 'Type of report to create.',
                  examples: ['payout_reconciliation'],
                }),
              filters: z
                .array(
                  z
                    .object({
                      name: z
                        .enum([
                          'remittance_reference',
                          'transaction_updated_at',
                          'balance_movement_date',
                          'balance_movement_type',
                        ])
                        .meta({ description: 'Field name to filter by.' }),
                      operator: z
                        .union([
                          z
                            .enum(['lt', 'gte'])
                            .meta({
                              description: 'Operator to use when filtering.',
                              examples: ['lt'],
                            }),
                          z.null(),
                        ])
                        .meta({
                          description:
                            'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
                        }),
                      value: z
                        .union([
                          z.array(z.string()),
                          z.string(),
                          z.array(
                            z
                              .enum([
                                'rebate',
                                'swift_fee',
                                'sale',
                                'refund',
                                'chargeback_warning',
                                'chargeback_warning_reverse',
                                'chargeback',
                                'chargeback_reverse',
                                'credit',
                              ])
                              .meta({ description: 'Type of balance movement to filter by.' }),
                          ),
                        ])
                        .meta({
                          description:
                            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                        }),
                    })
                    .meta({ description: 'List of filters applied to this report.' }),
                )
                .max(10)
                .meta({
                  description:
                    'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                }),
            })
            .meta({
              description: 'Report entity when working with payout reconciliation reports.',
            }),
          z
            .object({
              id: z
                .string()
                .regex(/^[a-z]{3,10}_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this report, prefixed with `rep_`',
                  examples: [
                    'txnitm_01gm302t81w94gyjpjpqypkzkf',
                    'txn_01h04vsbhqc62t8hmd4z3b578c',
                    'sub_01h04vsc0qhwtsbsxh3422wjs4',
                    'rep_01h9apkx1d320kpvvfyezr96k0',
                    'pro_01gsz97mq9pa4fkyy0wqenepkz',
                    'pri_01gsz8z1q1n00f12qt82y31smh',
                    'ntfset_01gt21c5pdx9q1e4mh1xrsjjn6',
                    'ntflog_01gyfq570sy1nsv2123sbs68kv',
                    'ntf_01ghbkd0frb9k95cnhwd1bxpvk',
                    'evt_01gks14ge726w50ch2tmaw2a1x',
                    'dsc_01gv5kpg05xp104ek2fmgjwttf',
                    'ctm_01grnn4zta5a1mf02jjze7y2ys',
                    'biz_01grrebrzaee2qj2fqqhmcyzaj',
                    'adjitm_01gw4rs4kex0prncwfne87ft8x',
                    'adj_01gya6twkp8y0tv1e19rsgst9m',
                    'add_01gm302t81w94gyjpjpqypkzkf',
                  ],
                }),
              status: z
                .enum(['pending', 'ready', 'failed', 'expired'])
                .default('pending')
                .meta({
                  description:
                    "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                }),
              rows: z
                .union([z.int(), z.null()])
                .meta({
                  description:
                    'Number of records in this report. `null` if the report is `pending`.',
                }),
              expires_at: z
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
                    'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                }),
              updated_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was last updated.',
                  examples: ['2024-10-13T07:20:50.52Z'],
                }),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was created.',
                  examples: ['2024-10-12T07:20:50.52Z'],
                }),
              type: z
                .literal('checkouts')
                .meta({ description: 'Type of report to create.', examples: ['checkouts'] }),
              filters: z
                .array(
                  z
                    .object({
                      name: z
                        .enum(['checkout_created_at', 'customer_country_code'])
                        .meta({ description: 'Field name to filter by.' }),
                      operator: z
                        .union([
                          z
                            .enum(['lt', 'gte'])
                            .meta({
                              description: 'Operator to use when filtering.',
                              examples: ['lt'],
                            }),
                          z.null(),
                        ])
                        .meta({
                          description:
                            'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
                        }),
                      value: z
                        .union([z.array(z.string()), z.string()])
                        .meta({
                          description:
                            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                        }),
                    })
                    .meta({ description: 'List of filters applied to this report.' }),
                )
                .max(10)
                .meta({
                  description:
                    'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
                }),
            })
            .meta({ description: 'Report entity when working with checkouts reports.' }),
          z
            .object({
              id: z
                .string()
                .regex(/^[a-z]{3,10}_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this report, prefixed with `rep_`',
                  examples: [
                    'txnitm_01gm302t81w94gyjpjpqypkzkf',
                    'txn_01h04vsbhqc62t8hmd4z3b578c',
                    'sub_01h04vsc0qhwtsbsxh3422wjs4',
                    'rep_01h9apkx1d320kpvvfyezr96k0',
                    'pro_01gsz97mq9pa4fkyy0wqenepkz',
                    'pri_01gsz8z1q1n00f12qt82y31smh',
                    'ntfset_01gt21c5pdx9q1e4mh1xrsjjn6',
                    'ntflog_01gyfq570sy1nsv2123sbs68kv',
                    'ntf_01ghbkd0frb9k95cnhwd1bxpvk',
                    'evt_01gks14ge726w50ch2tmaw2a1x',
                    'dsc_01gv5kpg05xp104ek2fmgjwttf',
                    'ctm_01grnn4zta5a1mf02jjze7y2ys',
                    'biz_01grrebrzaee2qj2fqqhmcyzaj',
                    'adjitm_01gw4rs4kex0prncwfne87ft8x',
                    'adj_01gya6twkp8y0tv1e19rsgst9m',
                    'add_01gm302t81w94gyjpjpqypkzkf',
                  ],
                }),
              status: z
                .enum(['pending', 'ready', 'failed', 'expired'])
                .default('pending')
                .meta({
                  description:
                    "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                }),
              rows: z
                .union([z.int(), z.null()])
                .meta({
                  description:
                    'Number of records in this report. `null` if the report is `pending`.',
                }),
              expires_at: z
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
                    'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                }),
              updated_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was last updated.',
                  examples: ['2024-10-13T07:20:50.52Z'],
                }),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string of when this report was created.',
                  examples: ['2024-10-12T07:20:50.52Z'],
                }),
              type: z
                .literal('subscriptions')
                .meta({ description: 'Type of report to create.', examples: ['subscriptions'] }),
              filters: z
                .array(
                  z
                    .object({
                      name: z
                        .enum([
                          'subscription_status',
                          'subscription_created_at',
                          'customer_country_code',
                          'subscription_scheduled_change_action',
                        ])
                        .meta({ description: 'Field name to filter by.' }),
                      operator: z
                        .union([
                          z
                            .enum(['lt', 'gte'])
                            .meta({
                              description: 'Operator to use when filtering.',
                              examples: ['lt'],
                            }),
                          z.null(),
                        ])
                        .meta({
                          description:
                            'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
                        }),
                      value: z
                        .union([
                          z.array(z.string()),
                          z.string(),
                          z.array(
                            z
                              .enum(['active', 'canceled', 'past_due', 'paused', 'trialing'])
                              .meta({ description: 'Subscription status to filter by.' }),
                          ),
                          z.array(
                            z
                              .enum(['cancel', 'pause', 'resume', 'none'])
                              .meta({ description: 'Scheduled change action to filter by.' }),
                          ),
                        ])
                        .meta({
                          description:
                            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                        }),
                    })
                    .meta({ description: 'List of filters applied to this report.' }),
                )
                .max(10)
                .meta({
                  description:
                    "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
                }),
            })
            .meta({ description: 'Report entity when working with subscriptions reports.' }),
        ])
        .meta({ description: 'New or changed entity.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
