import { os } from '@orpc/server'
import { type } from 'arktype'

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
      data: type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type({
                      id: type('string')
                        .and(/^[a-z]{3,10}_[a-z\d]{26}$/)
                        .describe('Unique Paddle ID for this report, prefixed with `rep_`'),
                      status: type("'pending' | 'ready' | 'failed' | 'expired'").describe(
                        "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                      ),
                      rows: type('number.integer | null').describe(
                        'Number of records in this report. `null` if the report is `pending`.',
                      ),
                      expires_at: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('RFC 3339 datetime string.'),
                      )
                        .or('null')
                        .describe(
                          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                        ),
                      updated_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('RFC 3339 datetime string of when this report was last updated.'),
                      created_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('RFC 3339 datetime string of when this report was created.'),
                      type: type("'adjustments' | 'adjustment_line_items'").describe(
                        'Type of report to create.',
                      ),
                      filters: type(
                        type(
                          type({
                            name: type(
                              "'action' | 'currency_code' | 'status' | 'updated_at'",
                            ).describe('Field name to filter by.'),
                            operator: type(
                              type("'lt' | 'gte'").describe('Operator to use when filtering.'),
                            )
                              .or('null')
                              .describe(
                                'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                              ),
                            value: type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          "'pending_approval' | 'approved' | 'rejected' | 'reversed'",
                                        ).describe(
                                          "Status of this adjustment. Set automatically by Paddle.\n\nMost refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but some are automatically approved. For sandbox accounts, Paddle automatically approves refunds every ten minutes.\n\nCredit adjustments don't require approval from Paddle, so they're created as `approved`.",
                                        ),
                                      ).array(),
                                    ).or(
                                      type(
                                        type(
                                          "'credit' | 'refund' | 'chargeback' | 'chargeback_reverse' | 'chargeback_warning' | 'chargeback_warning_reverse' | 'credit_reverse'",
                                        ).describe(
                                          'How this adjustment impacts the related transaction.',
                                        ),
                                      ).array(),
                                    ),
                                  ).or(
                                    type(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ).describe('RFC 3339 datetime string.'),
                                  ),
                                ).or(
                                  type(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                              ).or('string[]'),
                            )
                              .or('string')
                              .describe(
                                'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                              ),
                          }).describe(
                            'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                          ),
                        ).array(),
                      )
                        .and(type('unknown[] <= 10'))
                        .describe(
                          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                        ),
                    }).describe('Report entity when working with adjustments reports.'),
                  ).or(
                    type({
                      id: type('string')
                        .and(/^[a-z]{3,10}_[a-z\d]{26}$/)
                        .describe('Unique Paddle ID for this report, prefixed with `rep_`'),
                      status: type("'pending' | 'ready' | 'failed' | 'expired'").describe(
                        "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                      ),
                      rows: type('number.integer | null').describe(
                        'Number of records in this report. `null` if the report is `pending`.',
                      ),
                      expires_at: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('RFC 3339 datetime string.'),
                      )
                        .or('null')
                        .describe(
                          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                        ),
                      updated_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('RFC 3339 datetime string of when this report was last updated.'),
                      created_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('RFC 3339 datetime string of when this report was created.'),
                      type: type("'transactions' | 'transaction_line_items'").describe(
                        'Type of report to create.',
                      ),
                      filters: type(
                        type(
                          type({
                            name: type(
                              "'collection_mode' | 'currency_code' | 'origin' | 'status' | 'updated_at'",
                            ).describe('Field name to filter by.'),
                            operator: type(
                              type("'lt' | 'gte'").describe('Operator to use when filtering.'),
                            )
                              .or('null')
                              .describe(
                                'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                              ),
                            value: type('string[] | string').describe(
                              'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                            ),
                          }),
                        ).array(),
                      )
                        .and(type('unknown[] <= 10'))
                        .describe(
                          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                        ),
                    }).describe('Report entity when working with transactions reports.'),
                  ),
                ).or(
                  type({
                    id: type('string')
                      .and(/^[a-z]{3,10}_[a-z\d]{26}$/)
                      .describe('Unique Paddle ID for this report, prefixed with `rep_`'),
                    status: type("'pending' | 'ready' | 'failed' | 'expired'").describe(
                      "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                    ),
                    rows: type('number.integer | null').describe(
                      'Number of records in this report. `null` if the report is `pending`.',
                    ),
                    expires_at: type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('RFC 3339 datetime string.'),
                    )
                      .or('null')
                      .describe(
                        'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                      ),
                    updated_at: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('RFC 3339 datetime string of when this report was last updated.'),
                    created_at: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('RFC 3339 datetime string of when this report was created.'),
                    type: type("'products_prices'").describe('Type of report to create.'),
                    filters: type(
                      type(
                        type({
                          name: type(
                            "'product_status' | 'price_status' | 'product_type' | 'price_type' | 'product_updated_at' | 'price_updated_at'",
                          ).describe('Field name to filter by.'),
                          operator: type(
                            type("'lt' | 'gte'").describe('Operator to use when filtering.'),
                          )
                            .or('null')
                            .describe(
                              'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                            ),
                          value: type('string[] | string').describe('Value to filter by.'),
                        }).describe('List of filters applied to this report.'),
                      ).array(),
                    )
                      .and(type('unknown[] <= 10'))
                      .describe(
                        'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                      ),
                  }).describe('Report entity when working with the products and prices report.'),
                ),
              ).or(
                type({
                  id: type('string')
                    .and(/^[a-z]{3,10}_[a-z\d]{26}$/)
                    .describe('Unique Paddle ID for this report, prefixed with `rep_`'),
                  status: type("'pending' | 'ready' | 'failed' | 'expired'").describe(
                    "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                  ),
                  rows: type('number.integer | null').describe(
                    'Number of records in this report. `null` if the report is `pending`.',
                  ),
                  expires_at: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('RFC 3339 datetime string.'),
                  )
                    .or('null')
                    .describe(
                      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                    ),
                  updated_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('RFC 3339 datetime string of when this report was last updated.'),
                  created_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('RFC 3339 datetime string of when this report was created.'),
                  type: type("'discounts'").describe('Type of report to create.'),
                  filters: type(
                    type(
                      type({
                        name: type("'type' | 'status' | 'updated_at'").describe(
                          'Field name to filter by.',
                        ),
                        operator: type(
                          type("'lt' | 'gte'").describe('Operator to use when filtering.'),
                        )
                          .or('null')
                          .describe(
                            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                          ),
                        value: type('string[] | string').describe(
                          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                        ),
                      }).describe('List of filters applied to this report.'),
                    ).array(),
                  )
                    .and(type('unknown[] <= 10'))
                    .describe(
                      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                    ),
                }).describe('Report entity when working with the discounts report.'),
              ),
            ).or(
              type({
                id: type('string')
                  .and(/^[a-z]{3,10}_[a-z\d]{26}$/)
                  .describe('Unique Paddle ID for this report, prefixed with `rep_`'),
                status: type("'pending' | 'ready' | 'failed' | 'expired'").describe(
                  "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
                ),
                rows: type('number.integer | null').describe(
                  'Number of records in this report. `null` if the report is `pending`.',
                ),
                expires_at: type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('RFC 3339 datetime string.'),
                )
                  .or('null')
                  .describe(
                    'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                  ),
                updated_at: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('RFC 3339 datetime string of when this report was last updated.'),
                created_at: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('RFC 3339 datetime string of when this report was created.'),
                type: type("'balance'").describe('Type of report to create.'),
                filters: type(
                  type(
                    type({
                      name: type("'updated_at'").describe('Field name to filter by.'),
                      operator: type(
                        type("'lt' | 'gte'").describe('Operator to use when filtering.'),
                      )
                        .or('null')
                        .describe(
                          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
                        ),
                      value: type('string[] | string').describe(
                        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                      ),
                    }).describe('List of filters applied to this report.'),
                  ).array(),
                )
                  .and(type('unknown[] <= 10'))
                  .describe(
                    'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                  ),
              }).describe('Report entity when working with the balance report. Deprecated.'),
            ),
          ).or(
            type({
              id: type('string')
                .and(/^[a-z]{3,10}_[a-z\d]{26}$/)
                .describe('Unique Paddle ID for this report, prefixed with `rep_`'),
              status: type("'pending' | 'ready' | 'failed' | 'expired'").describe(
                "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
              ),
              rows: type('number.integer | null').describe(
                'Number of records in this report. `null` if the report is `pending`.',
              ),
              expires_at: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('RFC 3339 datetime string.'),
              )
                .or('null')
                .describe(
                  'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
                ),
              updated_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC 3339 datetime string of when this report was last updated.'),
              created_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC 3339 datetime string of when this report was created.'),
              type: type("'payout_reconciliation'").describe('Type of report to create.'),
              filters: type(
                type(
                  type({
                    name: type(
                      "'remittance_reference' | 'transaction_updated_at' | 'balance_movement_date' | 'balance_movement_type'",
                    ).describe('Field name to filter by.'),
                    operator: type(type("'lt' | 'gte'").describe('Operator to use when filtering.'))
                      .or('null')
                      .describe(
                        'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
                      ),
                    value: type(type('string[]').or('string'))
                      .or(
                        type(
                          type(
                            "'rebate' | 'swift_fee' | 'sale' | 'refund' | 'chargeback_warning' | 'chargeback_warning_reverse' | 'chargeback' | 'chargeback_reverse' | 'credit'",
                          ).describe('Type of balance movement to filter by.'),
                        ).array(),
                      )
                      .describe(
                        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                      ),
                  }).describe('List of filters applied to this report.'),
                ).array(),
              )
                .and(type('unknown[] <= 10'))
                .describe(
                  'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
                ),
            }).describe('Report entity when working with payout reconciliation reports.'),
          ),
        ).or(
          type({
            id: type('string')
              .and(/^[a-z]{3,10}_[a-z\d]{26}$/)
              .describe('Unique Paddle ID for this report, prefixed with `rep_`'),
            status: type("'pending' | 'ready' | 'failed' | 'expired'").describe(
              "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
            ),
            rows: type('number.integer | null').describe(
              'Number of records in this report. `null` if the report is `pending`.',
            ),
            expires_at: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC 3339 datetime string.'),
            )
              .or('null')
              .describe(
                'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
              ),
            updated_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC 3339 datetime string of when this report was last updated.'),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC 3339 datetime string of when this report was created.'),
            type: type("'checkouts'").describe('Type of report to create.'),
            filters: type(
              type(
                type({
                  name: type("'checkout_created_at' | 'customer_country_code'").describe(
                    'Field name to filter by.',
                  ),
                  operator: type(type("'lt' | 'gte'").describe('Operator to use when filtering.'))
                    .or('null')
                    .describe(
                      'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
                    ),
                  value: type('string[] | string').describe(
                    'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                  ),
                }).describe('List of filters applied to this report.'),
              ).array(),
            )
              .and(type('unknown[] <= 10'))
              .describe(
                'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
              ),
          }).describe('Report entity when working with checkouts reports.'),
        ),
      )
        .or(
          type({
            id: type('string')
              .and(/^[a-z]{3,10}_[a-z\d]{26}$/)
              .describe('Unique Paddle ID for this report, prefixed with `rep_`'),
            status: type("'pending' | 'ready' | 'failed' | 'expired'").describe(
              "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
            ),
            rows: type('number.integer | null').describe(
              'Number of records in this report. `null` if the report is `pending`.',
            ),
            expires_at: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC 3339 datetime string.'),
            )
              .or('null')
              .describe(
                'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
              ),
            updated_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC 3339 datetime string of when this report was last updated.'),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC 3339 datetime string of when this report was created.'),
            type: type("'subscriptions'").describe('Type of report to create.'),
            filters: type(
              type(
                type({
                  name: type(
                    "'subscription_status' | 'subscription_created_at' | 'customer_country_code' | 'subscription_scheduled_change_action'",
                  ).describe('Field name to filter by.'),
                  operator: type(type("'lt' | 'gte'").describe('Operator to use when filtering.'))
                    .or('null')
                    .describe(
                      'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
                    ),
                  value: type(
                    type(type('string[]').or('string')).or(
                      type(
                        type("'active' | 'canceled' | 'past_due' | 'paused' | 'trialing'").describe(
                          'Subscription status to filter by.',
                        ),
                      ).array(),
                    ),
                  )
                    .or(
                      type(
                        type("'cancel' | 'pause' | 'resume' | 'none'").describe(
                          'Scheduled change action to filter by.',
                        ),
                      ).array(),
                    )
                    .describe(
                      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
                    ),
                }).describe('List of filters applied to this report.'),
              ).array(),
            )
              .and(type('unknown[] <= 10'))
              .describe(
                "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
              ),
          }).describe('Report entity when working with subscriptions reports.'),
        )
        .describe('New or changed entity.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
