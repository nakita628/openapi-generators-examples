import { os } from '@orpc/server'
import * as z from 'zod'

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
            .regex(/^dsc_[a-z\d]{26}$/)
            .meta({
              description: 'Unique Paddle ID for this discount, prefixed with `dsc_`.',
              examples: ['dsc_01gv5kpg05xp104ek2fmgjwttf'],
            }),
          status: z
            .enum(['active', 'archived'])
            .meta({ description: 'Whether this entity can be used in Paddle.' }),
          description: z
            .string()
            .min(1)
            .max(500)
            .meta({
              description:
                'Short description for this discount for your reference. Not shown to customers.',
            }),
          enabled_for_checkout: z
            .boolean()
            .meta({
              description:
                'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
            }),
          code: z.union([
            z
              .string()
              .regex(/^[a-zA-Z0-9]{1,32}$/)
              .min(1)
              .max(32)
              .meta({
                description:
                  'Unique code that customers can use to apply this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.',
              }),
            z.null(),
          ]),
          type: z
            .enum(['flat', 'flat_per_seat', 'percentage'])
            .meta({
              description:
                'Type of discount. Determines how this discount impacts the checkout or transaction total.',
            }),
          amount: z
            .string()
            .meta({
              description:
                'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
            }),
          currency_code: z.union([
            z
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
            z.null(),
          ]),
          recur: z
            .boolean()
            .meta({
              description:
                'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
            }),
          maximum_recurring_intervals: z
            .union([z.int(), z.null()])
            .meta({
              description:
                "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
            }),
          usage_limit: z
            .union([z.int(), z.null()])
            .meta({
              description:
                "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
            }),
          restrict_to: z
            .union([z.array(z.string().regex(/^(pri|pro)_[a-z\d]{26}$/)), z.null()])
            .meta({
              description:
                'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
            }),
          expires_at: z.union([
            z.iso
              .datetime({ offset: true })
              .meta({
                description: 'RFC 3339 datetime string.',
                examples: ['2024-10-12T07:20:50.52Z'],
              }),
            z.null(),
          ]),
          mode: z.union([
            z
              .enum(['standard', 'custom'])
              .meta({
                description:
                  'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
              }),
            z.null(),
          ]),
          discount_group_id: z
            .union([
              z
                .string()
                .regex(/^dsg_[a-z\d]{26}$/)
                .meta({
                  description: 'Unique Paddle ID for this discount group, prefixed with `dsg_`.',
                  examples: ['dsg_01js2gqehzccfkywgx1jk2mtsp'],
                }),
              z.null(),
            ])
            .meta({ examples: ['dsg_01js2gqehzccfkywgx1jk2mtsp'] }),
          custom_data: z.union([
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
          ]),
          import_meta: z.union([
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
          ]),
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
        .meta({ description: 'New or changed entity.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
