import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDiscountImported = os
  .route({
    method: 'POST',
    path: '/discount.imported',
    tags: ['Discounts'],
    summary: 'discount.imported',
    description:
      "Occurs when a discount is imported.\n\nPayload includes the complete discount entity, except `times_used`. This field changes frequently, so isn't included in payloads. [Get a discount using the API](https://developer.paddle.com/api-reference/discounts/get-discount) to see the latest value.",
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
          .and(/^dsc_[a-z\d]{26}$/)
          .describe('Unique Paddle ID for this discount, prefixed with `dsc_`.'),
        status: type("'active' | 'archived'").describe(
          'Whether this entity can be used in Paddle.',
        ),
        description: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'Short description for this discount for your reference. Not shown to customers.',
          ),
        enabled_for_checkout: type('boolean').describe(
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
        ),
        code: type(
          type('string')
            .and(/^[a-zA-Z0-9]{1,32}$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
            .describe(
              'Unique code that customers can use to apply this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.',
            ),
        ).or('null'),
        type: type("'flat' | 'flat_per_seat' | 'percentage'").describe(
          'Type of discount. Determines how this discount impacts the checkout or transaction total.',
        ),
        amount: type('string').describe(
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
        ),
        currency_code: type(
          type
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
        ).or('null'),
        recur: type('boolean').describe(
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
        ),
        maximum_recurring_intervals: type('number.integer | null').describe(
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
        ),
        usage_limit: type('number.integer | null').describe(
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
        ),
        restrict_to: type(type(type('string').and(/^(pri|pro)_[a-z\d]{26}$/)).array())
          .or('null')
          .describe(
            'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
          ),
        expires_at: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('RFC 3339 datetime string.'),
        ).or('null'),
        mode: type(
          type("'standard' | 'custom'").describe(
            'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
          ),
        ).or('null'),
        discount_group_id: type(
          type('string')
            .and(/^dsg_[a-z\d]{26}$/)
            .describe('Unique Paddle ID for this discount group, prefixed with `dsg_`.'),
        ).or('null'),
        custom_data: type(
          type({})
            .narrow((data) => Object.values(data).every((value) => type('unknown').allows(value)))
            .describe('Your own structured key-value data.'),
        ).or('null'),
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
      }).describe('New or changed entity.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
