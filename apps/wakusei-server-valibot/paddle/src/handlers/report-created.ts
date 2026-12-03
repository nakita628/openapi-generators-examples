import { os } from '@orpc/server'
import * as v from 'valibot'

export const postReportCreated = os
  .route({
    method: 'POST',
    path: '/report.created',
    tags: ['Reports'],
    summary: 'report.created',
    description: 'Occurs when an report is created.',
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
        v.union([
          v.pipe(
            v.object({
              id: v.pipe(
                v.pipe(v.string(), v.regex(/^[a-z]{3,10}_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
                v.metadata({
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
              ),
              status: v.pipe(
                v.optional(v.picklist(['pending', 'ready', 'failed', 'expired']), 'pending'),
                v.description(
                  "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                ),
              ),
              rows: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description(
                  'Number of records in this report. `null` if the report is `pending`.',
                ),
              ),
              expires_at: v.pipe(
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
                  'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                ),
              ),
              updated_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was last updated.'),
                v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was created.'),
                v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
              ),
              type: v.pipe(
                v.picklist(['adjustments', 'adjustment_line_items']),
                v.description('Type of report to create.'),
                v.metadata({ examples: ['adjustments'] }),
              ),
              filters: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        name: v.pipe(
                          v.picklist(['action', 'currency_code', 'status', 'updated_at']),
                          v.description('Field name to filter by.'),
                        ),
                        operator: v.pipe(
                          v.union([
                            v.pipe(
                              v.picklist(['lt', 'gte']),
                              v.description('Operator to use when filtering.'),
                              v.metadata({ examples: ['lt'] }),
                            ),
                            v.null(),
                          ]),
                          v.description(
                            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                          ),
                        ),
                        value: v.pipe(
                          v.union([
                            v.array(
                              v.pipe(
                                v.picklist([
                                  'pending_approval',
                                  'approved',
                                  'rejected',
                                  'reversed',
                                ]),
                                v.description(
                                  "Status of this adjustment. Set automatically by Paddle.\n\nMost refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but some are automatically approved. For sandbox accounts, Paddle automatically approves refunds every ten minutes.\n\nCredit adjustments don't require approval from Paddle, so they're created as `approved`.",
                                ),
                              ),
                            ),
                            v.array(
                              v.pipe(
                                v.picklist([
                                  'credit',
                                  'refund',
                                  'chargeback',
                                  'chargeback_reverse',
                                  'chargeback_warning',
                                  'chargeback_warning_reverse',
                                  'credit_reverse',
                                ]),
                                v.description(
                                  'How this adjustment impacts the related transaction.',
                                ),
                              ),
                            ),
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
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.array(v.string()),
                            v.string(),
                          ]),
                          v.description(
                            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                          ),
                        ),
                      }),
                      v.description(
                        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                      ),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description(
                  'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                ),
              ),
            }),
            v.description('Report entity when working with adjustments reports.'),
          ),
          v.pipe(
            v.object({
              id: v.pipe(
                v.pipe(v.string(), v.regex(/^[a-z]{3,10}_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
                v.metadata({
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
              ),
              status: v.pipe(
                v.optional(v.picklist(['pending', 'ready', 'failed', 'expired']), 'pending'),
                v.description(
                  "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                ),
              ),
              rows: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description(
                  'Number of records in this report. `null` if the report is `pending`.',
                ),
              ),
              expires_at: v.pipe(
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
                  'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                ),
              ),
              updated_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was last updated.'),
                v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was created.'),
                v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
              ),
              type: v.pipe(
                v.picklist(['transactions', 'transaction_line_items']),
                v.description('Type of report to create.'),
                v.metadata({ examples: ['transactions'] }),
              ),
              filters: v.pipe(
                v.pipe(
                  v.array(
                    v.object({
                      name: v.pipe(
                        v.picklist([
                          'collection_mode',
                          'currency_code',
                          'origin',
                          'status',
                          'updated_at',
                        ]),
                        v.description('Field name to filter by.'),
                      ),
                      operator: v.pipe(
                        v.union([
                          v.pipe(
                            v.picklist(['lt', 'gte']),
                            v.description('Operator to use when filtering.'),
                            v.metadata({ examples: ['lt'] }),
                          ),
                          v.null(),
                        ]),
                        v.description(
                          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                        ),
                      ),
                      value: v.pipe(
                        v.union([v.array(v.string()), v.string()]),
                        v.description(
                          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                        ),
                      ),
                    }),
                  ),
                  v.maxLength(10),
                ),
                v.description(
                  'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                ),
              ),
            }),
            v.description('Report entity when working with transactions reports.'),
          ),
          v.pipe(
            v.object({
              id: v.pipe(
                v.pipe(v.string(), v.regex(/^[a-z]{3,10}_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
                v.metadata({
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
              ),
              status: v.pipe(
                v.optional(v.picklist(['pending', 'ready', 'failed', 'expired']), 'pending'),
                v.description(
                  "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                ),
              ),
              rows: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description(
                  'Number of records in this report. `null` if the report is `pending`.',
                ),
              ),
              expires_at: v.pipe(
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
                  'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                ),
              ),
              updated_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was last updated.'),
                v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was created.'),
                v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
              ),
              type: v.pipe(
                v.literal('products_prices'),
                v.description('Type of report to create.'),
                v.metadata({ examples: ['products_prices'] }),
              ),
              filters: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        name: v.pipe(
                          v.picklist([
                            'product_status',
                            'price_status',
                            'product_type',
                            'price_type',
                            'product_updated_at',
                            'price_updated_at',
                          ]),
                          v.description('Field name to filter by.'),
                        ),
                        operator: v.pipe(
                          v.union([
                            v.pipe(
                              v.picklist(['lt', 'gte']),
                              v.description('Operator to use when filtering.'),
                              v.metadata({ examples: ['lt'] }),
                            ),
                            v.null(),
                          ]),
                          v.description(
                            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                          ),
                        ),
                        value: v.pipe(
                          v.union([v.array(v.string()), v.string()]),
                          v.description('Value to filter by.'),
                        ),
                      }),
                      v.description('List of filters applied to this report.'),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description(
                  'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                ),
              ),
            }),
            v.description('Report entity when working with the products and prices report.'),
          ),
          v.pipe(
            v.object({
              id: v.pipe(
                v.pipe(v.string(), v.regex(/^[a-z]{3,10}_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
                v.metadata({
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
              ),
              status: v.pipe(
                v.optional(v.picklist(['pending', 'ready', 'failed', 'expired']), 'pending'),
                v.description(
                  "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                ),
              ),
              rows: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description(
                  'Number of records in this report. `null` if the report is `pending`.',
                ),
              ),
              expires_at: v.pipe(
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
                  'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                ),
              ),
              updated_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was last updated.'),
                v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was created.'),
                v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
              ),
              type: v.pipe(
                v.literal('discounts'),
                v.description('Type of report to create.'),
                v.metadata({ examples: ['discounts'] }),
              ),
              filters: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        name: v.pipe(
                          v.picklist(['type', 'status', 'updated_at']),
                          v.description('Field name to filter by.'),
                        ),
                        operator: v.pipe(
                          v.union([
                            v.pipe(
                              v.picklist(['lt', 'gte']),
                              v.description('Operator to use when filtering.'),
                              v.metadata({ examples: ['lt'] }),
                            ),
                            v.null(),
                          ]),
                          v.description(
                            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                          ),
                        ),
                        value: v.pipe(
                          v.union([v.array(v.string()), v.string()]),
                          v.description(
                            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                          ),
                        ),
                      }),
                      v.description('List of filters applied to this report.'),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description(
                  'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                ),
              ),
            }),
            v.description('Report entity when working with the discounts report.'),
          ),
          v.pipe(
            v.object({
              id: v.pipe(
                v.pipe(v.string(), v.regex(/^[a-z]{3,10}_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
                v.metadata({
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
              ),
              status: v.pipe(
                v.optional(v.picklist(['pending', 'ready', 'failed', 'expired']), 'pending'),
                v.description(
                  "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                ),
              ),
              rows: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description(
                  'Number of records in this report. `null` if the report is `pending`.',
                ),
              ),
              expires_at: v.pipe(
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
                  'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                ),
              ),
              updated_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was last updated.'),
                v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was created.'),
                v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
              ),
              type: v.pipe(
                v.literal('balance'),
                v.description('Type of report to create.'),
                v.metadata({ examples: ['balance'], deprecated: true }),
              ),
              filters: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        name: v.pipe(
                          v.literal('updated_at'),
                          v.description('Field name to filter by.'),
                        ),
                        operator: v.pipe(
                          v.union([
                            v.pipe(
                              v.picklist(['lt', 'gte']),
                              v.description('Operator to use when filtering.'),
                              v.metadata({ examples: ['lt'] }),
                            ),
                            v.null(),
                          ]),
                          v.description(
                            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                          ),
                        ),
                        value: v.pipe(
                          v.union([v.array(v.string()), v.string()]),
                          v.description(
                            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                          ),
                        ),
                      }),
                      v.description('List of filters applied to this report.'),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description(
                  'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                ),
              ),
            }),
            v.description('Report entity when working with the balance report. Deprecated.'),
            v.metadata({ deprecated: true }),
          ),
          v.pipe(
            v.object({
              id: v.pipe(
                v.pipe(v.string(), v.regex(/^[a-z]{3,10}_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
                v.metadata({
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
              ),
              status: v.pipe(
                v.optional(v.picklist(['pending', 'ready', 'failed', 'expired']), 'pending'),
                v.description(
                  "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                ),
              ),
              rows: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description(
                  'Number of records in this report. `null` if the report is `pending`.',
                ),
              ),
              expires_at: v.pipe(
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
                  'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                ),
              ),
              updated_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was last updated.'),
                v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was created.'),
                v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
              ),
              type: v.pipe(
                v.literal('payout_reconciliation'),
                v.description('Type of report to create.'),
                v.metadata({ examples: ['payout_reconciliation'] }),
              ),
              filters: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        name: v.pipe(
                          v.picklist([
                            'remittance_reference',
                            'transaction_updated_at',
                            'balance_movement_date',
                            'balance_movement_type',
                          ]),
                          v.description('Field name to filter by.'),
                        ),
                        operator: v.pipe(
                          v.union([
                            v.pipe(
                              v.picklist(['lt', 'gte']),
                              v.description('Operator to use when filtering.'),
                              v.metadata({ examples: ['lt'] }),
                            ),
                            v.null(),
                          ]),
                          v.description(
                            'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
                          ),
                        ),
                        value: v.pipe(
                          v.union([
                            v.array(v.string()),
                            v.string(),
                            v.array(
                              v.pipe(
                                v.picklist([
                                  'rebate',
                                  'swift_fee',
                                  'sale',
                                  'refund',
                                  'chargeback_warning',
                                  'chargeback_warning_reverse',
                                  'chargeback',
                                  'chargeback_reverse',
                                  'credit',
                                ]),
                                v.description('Type of balance movement to filter by.'),
                              ),
                            ),
                          ]),
                          v.description(
                            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                          ),
                        ),
                      }),
                      v.description('List of filters applied to this report.'),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description(
                  'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                ),
              ),
            }),
            v.description('Report entity when working with payout reconciliation reports.'),
          ),
          v.pipe(
            v.object({
              id: v.pipe(
                v.pipe(v.string(), v.regex(/^[a-z]{3,10}_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
                v.metadata({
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
              ),
              status: v.pipe(
                v.optional(v.picklist(['pending', 'ready', 'failed', 'expired']), 'pending'),
                v.description(
                  "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                ),
              ),
              rows: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description(
                  'Number of records in this report. `null` if the report is `pending`.',
                ),
              ),
              expires_at: v.pipe(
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
                  'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                ),
              ),
              updated_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was last updated.'),
                v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was created.'),
                v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
              ),
              type: v.pipe(
                v.literal('checkouts'),
                v.description('Type of report to create.'),
                v.metadata({ examples: ['checkouts'] }),
              ),
              filters: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        name: v.pipe(
                          v.picklist(['checkout_created_at', 'customer_country_code']),
                          v.description('Field name to filter by.'),
                        ),
                        operator: v.pipe(
                          v.union([
                            v.pipe(
                              v.picklist(['lt', 'gte']),
                              v.description('Operator to use when filtering.'),
                              v.metadata({ examples: ['lt'] }),
                            ),
                            v.null(),
                          ]),
                          v.description(
                            'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
                          ),
                        ),
                        value: v.pipe(
                          v.union([v.array(v.string()), v.string()]),
                          v.description(
                            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                          ),
                        ),
                      }),
                      v.description('List of filters applied to this report.'),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description(
                  'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
                ),
              ),
            }),
            v.description('Report entity when working with checkouts reports.'),
          ),
          v.pipe(
            v.object({
              id: v.pipe(
                v.pipe(v.string(), v.regex(/^[a-z]{3,10}_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
                v.metadata({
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
              ),
              status: v.pipe(
                v.optional(v.picklist(['pending', 'ready', 'failed', 'expired']), 'pending'),
                v.description(
                  "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                ),
              ),
              rows: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description(
                  'Number of records in this report. `null` if the report is `pending`.',
                ),
              ),
              expires_at: v.pipe(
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
                  'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                ),
              ),
              updated_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was last updated.'),
                v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string of when this report was created.'),
                v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
              ),
              type: v.pipe(
                v.literal('subscriptions'),
                v.description('Type of report to create.'),
                v.metadata({ examples: ['subscriptions'] }),
              ),
              filters: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        name: v.pipe(
                          v.picklist([
                            'subscription_status',
                            'subscription_created_at',
                            'customer_country_code',
                            'subscription_scheduled_change_action',
                          ]),
                          v.description('Field name to filter by.'),
                        ),
                        operator: v.pipe(
                          v.union([
                            v.pipe(
                              v.picklist(['lt', 'gte']),
                              v.description('Operator to use when filtering.'),
                              v.metadata({ examples: ['lt'] }),
                            ),
                            v.null(),
                          ]),
                          v.description(
                            'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
                          ),
                        ),
                        value: v.pipe(
                          v.union([
                            v.array(v.string()),
                            v.string(),
                            v.array(
                              v.pipe(
                                v.picklist([
                                  'active',
                                  'canceled',
                                  'past_due',
                                  'paused',
                                  'trialing',
                                ]),
                                v.description('Subscription status to filter by.'),
                              ),
                            ),
                            v.array(
                              v.pipe(
                                v.picklist(['cancel', 'pause', 'resume', 'none']),
                                v.description('Scheduled change action to filter by.'),
                              ),
                            ),
                          ]),
                          v.description(
                            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                          ),
                        ),
                      }),
                      v.description('List of filters applied to this report.'),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description(
                  "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
                ),
              ),
            }),
            v.description('Report entity when working with subscriptions reports.'),
          ),
        ]),
        v.description('New or changed entity.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
