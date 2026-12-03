import { os } from '@orpc/server'
import * as v from 'valibot'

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
            v.pipe(v.string(), v.regex(/^dsc_[a-z\d]{26}$/)),
            v.description('Unique Paddle ID for this discount, prefixed with `dsc_`.'),
            v.metadata({ examples: ['dsc_01gv5kpg05xp104ek2fmgjwttf'] }),
          ),
          status: v.pipe(
            v.picklist(['active', 'archived']),
            v.description('Whether this entity can be used in Paddle.'),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description(
              'Short description for this discount for your reference. Not shown to customers.',
            ),
          ),
          enabled_for_checkout: v.pipe(
            v.boolean(),
            v.description(
              'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
            ),
          ),
          code: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-zA-Z0-9]{1,32}$/),
                v.minCodePoints(1),
                v.maxCodePoints(32),
              ),
              v.description(
                'Unique code that customers can use to apply this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.',
              ),
            ),
            v.null(),
          ]),
          type: v.pipe(
            v.picklist(['flat', 'flat_per_seat', 'percentage']),
            v.description(
              'Type of discount. Determines how this discount impacts the checkout or transaction total.',
            ),
          ),
          amount: v.pipe(
            v.string(),
            v.description(
              'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
            ),
          ),
          currency_code: v.union([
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
              v.description('Supported three-letter ISO 4217 currency code.'),
            ),
            v.null(),
          ]),
          recur: v.pipe(
            v.boolean(),
            v.description(
              'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
            ),
          ),
          maximum_recurring_intervals: v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
            ),
          ),
          usage_limit: v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
            ),
          ),
          restrict_to: v.pipe(
            v.union([v.array(v.pipe(v.string(), v.regex(/^(pri|pro)_[a-z\d]{26}$/))), v.null()]),
            v.description(
              'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
            ),
          ),
          expires_at: v.union([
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
          mode: v.union([
            v.pipe(
              v.picklist(['standard', 'custom']),
              v.description(
                'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
              ),
            ),
            v.null(),
          ]),
          discount_group_id: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.regex(/^dsg_[a-z\d]{26}$/)),
                v.description('Unique Paddle ID for this discount group, prefixed with `dsg_`.'),
                v.metadata({ examples: ['dsg_01js2gqehzccfkywgx1jk2mtsp'] }),
              ),
              v.null(),
            ]),
            v.metadata({ examples: ['dsg_01js2gqehzccfkywgx1jk2mtsp'] }),
          ),
          custom_data: v.union([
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
          import_meta: v.union([
            v.pipe(
              v.object({
                external_id: v.optional(
                  v.union([
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                      v.description(
                        'Reference or identifier for this entity from the provider where it was imported from.',
                      ),
                      v.metadata({ examples: ['9b95b0b8-e10f-441a-862e-1936a6d818ab'] }),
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
        v.description('New or changed entity.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
