import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSubscriptionCreated = os
  .route({
    method: 'POST',
    path: '/subscription.created',
    tags: ['Subscriptions'],
    summary: 'subscription.created',
    description:
      "Occurs when a subscription is created. Paddle automatically creates subscriptions for recurring items when automatically-collected transactions are `completed`, or when manually-collected transactions are `billed`.\n\n[`subscription.trialing`](/webhooks/subscriptions/subscription-trialing) or [`subscription.activated`](/webhooks/subscriptions/subscription-activated) typically follow.\n\nPayload includes the complete subscription entity, except `management_urls`. Subscription management links are temporary, so they're not included. [Get a subscription using the API](/api-reference/subscriptions/get-subscription) to get management links for a subscription.\n\nIt also includes a `transaction_id` field, which contains the Paddle ID of the completed or billed transaction that caused Paddle to create this subscription. You can use this match the created subscription with related transaction events [as part of provisioning](/build/subscriptions/provision-access-webhooks). Other subscription events don't include this field, and it is not returned by the API when working with subscription entities.",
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
          .and(/^sub_[a-z\d]{26}$/)
          .describe('Unique Paddle ID for this subscription entity, prefixed with `sub_`.'),
        status: type("'active' | 'canceled' | 'past_due' | 'paused' | 'trialing'").describe(
          'Status of this subscription. Set automatically by Paddle. Use the pause subscription or cancel subscription operations to change.',
        ),
        customer_id: type('string')
          .and(/^ctm_[a-z\d]{26}$/)
          .describe('Unique Paddle ID for this customer entity, prefixed with `ctm_`.'),
        address_id: type('string')
          .and(/^add_[a-z\d]{26}$/)
          .describe('Unique Paddle ID for this address entity, prefixed with `add_`.'),
        business_id: type(
          type('string')
            .and(/^biz_[a-z\d]{26}$/)
            .describe('Unique Paddle ID for this business entity, prefixed with `biz_`.'),
        ).or('null'),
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
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('RFC 3339 datetime string.'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('RFC 3339 datetime string.'),
        started_at: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('RFC 3339 datetime string.'),
        )
          .or('null')
          .describe(
            'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
          ),
        first_billed_at: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('RFC 3339 datetime string.'),
        )
          .or('null')
          .describe(
            'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
          ),
        next_billed_at: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('RFC 3339 datetime string.'),
        )
          .or('null')
          .describe(
            'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
          ),
        paused_at: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('RFC 3339 datetime string.'),
        )
          .or('null')
          .describe(
            'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
          ),
        canceled_at: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('RFC 3339 datetime string.'),
        )
          .or('null')
          .describe(
            'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
          ),
        discount: type(
          type({
            id: type('string')
              .and(/^dsc_[a-z\d]{26}$/)
              .describe('Unique Paddle ID for this discount, prefixed with `dsc_`.'),
            starts_at: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC 3339 datetime string.'),
            )
              .or('null')
              .describe(
                'RFC 3339 datetime string of when this discount was first applied. `null` for canceled subscriptions where a discount was redeemed but never applied to a transaction.',
              ),
            ends_at: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC 3339 datetime string.'),
            )
              .or('null')
              .describe(
                'RFC 3339 datetime string of when this discount no longer applies. Where a discount has `maximum_recurring_intervals`, this is the date of the last billing period where this discount applies. `null` where a discount recurs forever.',
              ),
            type: type("'recurring' | 'one-off'").describe(
              'Whether this discount applies for multiple billing periods.',
            ),
          }).describe('Details of the discount applied to this subscription.'),
        ).or('null'),
        collection_mode: type(
          type("'automatic' | 'manual'").describe(
            'How payment is collected. `automatic` for checkout, `manual` for invoices.',
          ),
        )
          .or('null')
          .describe(
            'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
          ),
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
        ).or('null'),
        current_billing_period: type(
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
            'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
          ),
        billing_cycle: type({
          interval: type("'day' | 'week' | 'month' | 'year'").describe('Unit of time.'),
          frequency: type('number.integer >= 1').describe('Amount of time.'),
        }).describe(
          'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
        ),
        scheduled_change: type(
          type({
            action: type("'cancel' | 'pause' | 'resume'").describe(
              "Kind of change that's scheduled to be applied to this subscription.",
            ),
            effective_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('RFC 3339 datetime string of when this scheduled change takes effect.'),
            resume_at: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC 3339 datetime string.'),
            )
              .or('null')
              .describe(
                'RFC 3339 datetime string of when a paused subscription should resume. Only used for `pause` scheduled changes.',
              ),
          }).describe(
            "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
          ),
        ).or('null'),
        items: type(
          type({
            status: type("'active' | 'inactive' | 'trialing'").describe(
              'Status of this subscription item. Set automatically by Paddle.',
            ),
            quantity: type('number >= 1').describe('Quantity of this item on the subscription.'),
            recurring: type('boolean').describe(
              'Whether this is a recurring item. `false` if one-time.',
            ),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'RFC 3339 datetime string of when this item was added to this subscription.',
            ),
            updated_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'RFC 3339 datetime string of when this item was last updated on this subscription.',
            ),
            previously_billed_at: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC 3339 datetime string.'),
            )
              .or('null')
              .describe('RFC 3339 datetime string of when this item was last billed.'),
            next_billed_at: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('RFC 3339 datetime string.'),
            )
              .or('null')
              .describe(
                'RFC 3339 datetime string of when this item is next scheduled to be billed.',
              ),
            trial_dates: type(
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
              .describe('Trial dates for this item.'),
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
                .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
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
                    (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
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
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
              'Related price entity for this item. This reflects the price entity at the time it was added to the subscription.',
            ),
            product: type({
              id: type('string')
                .and(/^pro_[a-z\d]{26}$/)
                .describe('Unique Paddle ID for this product, prefixed with `pro_`.'),
              name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
              'Related product entity for this item. This reflects the product entity at the time it was added to the subscription.',
            ),
          }).describe('Represents a subscription item.'),
        ).array(),
        consent_requirements: type(
          type(
            type({
              id: type('string')
                .and(/^subconreq_[a-z\d]{26}$/)
                .describe(
                  'Unique Paddle ID for this subscription consent requirement entity, prefixed with `subconreq_`.',
                ),
              requirement: type("'trial_ending' | 'introductory_discount_ending'").describe(
                'Type of consent required for successful renewal.',
              ),
              status: type("'pending' | 'granted' | 'voided'").describe(
                'Status of this consent requirement.',
              ),
              created_at: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
              ),
              consent_period: type(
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
                  'Period during which consent for this subscription can be granted. `null` if there is no `next_billed_at` or the consent requirement does not apply to the current billing period.',
                ),
              granted_at: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('RFC 3339 datetime string.'),
              )
                .or('null')
                .describe(
                  'RFC 3339 datetime string of when the customer granted their consent. `null` if not yet granted.',
                ),
              voided_at: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('RFC 3339 datetime string.'),
              )
                .or('null')
                .describe(
                  'RFC 3339 datetime string of when consent was voided or no longer required. `null` if not voided.',
                ),
            }).describe(
              'Represents a specific condition under which explicit customer consent is, or was, mandated for a subscription renewal.',
            ),
          ).array(),
        )
          .or('null')
          .describe(
            "List of active consent requirements for the subscription's current billing period.",
          ),
        custom_data: type(
          type({})
            .narrow((data) => Object.values(data).every((value) => type('unknown').allows(value)))
            .describe('Your own structured key-value data.'),
        )
          .or('null')
          .describe('Your own structured key-value data.'),
        import_meta: type(
          type({
            'external_id?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe(
                  'Reference or identifier for this entity from the provider where it was imported from.',
                ),
            ).or('null'),
            imported_from: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('Name of the platform or provider where this entity was imported from.'),
          }).describe('Import information for this entity. `null` if this entity is not imported.'),
        ).or('null'),
        transaction_id: type('string')
          .and(/^txn_[a-z\d]{26}$/)
          .describe('Unique Paddle ID for this transaction entity, prefixed with `txn_`.'),
      }).describe('New or changed entity.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
