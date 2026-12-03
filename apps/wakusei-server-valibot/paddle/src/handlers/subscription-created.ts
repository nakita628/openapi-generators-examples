import { os } from '@orpc/server'
import * as v from 'valibot'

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
            v.pipe(v.string(), v.regex(/^sub_[a-z\d]{26}$/)),
            v.description('Unique Paddle ID for this subscription entity, prefixed with `sub_`.'),
            v.metadata({ examples: ['sub_01h04vsc0qhwtsbsxh3422wjs4'] }),
          ),
          status: v.pipe(
            v.picklist(['active', 'canceled', 'past_due', 'paused', 'trialing']),
            v.description(
              'Status of this subscription. Set automatically by Paddle. Use the pause subscription or cancel subscription operations to change.',
            ),
          ),
          customer_id: v.pipe(
            v.pipe(v.string(), v.regex(/^ctm_[a-z\d]{26}$/)),
            v.description('Unique Paddle ID for this customer entity, prefixed with `ctm_`.'),
            v.metadata({ examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'] }),
          ),
          address_id: v.pipe(
            v.pipe(v.string(), v.regex(/^add_[a-z\d]{26}$/)),
            v.description('Unique Paddle ID for this address entity, prefixed with `add_`.'),
            v.metadata({ examples: ['add_01gm302t81w94gyjpjpqypkzkf'] }),
          ),
          business_id: v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^biz_[a-z\d]{26}$/)),
              v.description('Unique Paddle ID for this business entity, prefixed with `biz_`.'),
              v.metadata({ examples: ['biz_01grrebrzaee2qj2fqqhmcyzaj'] }),
            ),
            v.null(),
          ]),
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
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('RFC 3339 datetime string.'),
            v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
          ),
          updated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('RFC 3339 datetime string.'),
            v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
          ),
          started_at: v.pipe(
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
              'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
            ),
          ),
          first_billed_at: v.pipe(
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
              'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
            ),
          ),
          next_billed_at: v.pipe(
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
              'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
            ),
          ),
          paused_at: v.pipe(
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
              'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
            ),
          ),
          canceled_at: v.pipe(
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
              'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
            ),
          ),
          discount: v.union([
            v.pipe(
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.regex(/^dsc_[a-z\d]{26}$/)),
                  v.description('Unique Paddle ID for this discount, prefixed with `dsc_`.'),
                  v.metadata({ examples: ['dsc_01gv5kpg05xp104ek2fmgjwttf'] }),
                ),
                starts_at: v.pipe(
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
                    'RFC 3339 datetime string of when this discount was first applied. `null` for canceled subscriptions where a discount was redeemed but never applied to a transaction.',
                  ),
                ),
                ends_at: v.pipe(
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
                    'RFC 3339 datetime string of when this discount no longer applies. Where a discount has `maximum_recurring_intervals`, this is the date of the last billing period where this discount applies. `null` where a discount recurs forever.',
                  ),
                ),
                type: v.pipe(
                  v.picklist(['recurring', 'one-off']),
                  v.description('Whether this discount applies for multiple billing periods.'),
                ),
              }),
              v.description('Details of the discount applied to this subscription.'),
            ),
            v.null(),
          ]),
          collection_mode: v.pipe(
            v.union([
              v.pipe(
                v.picklist(['automatic', 'manual']),
                v.description(
                  'How payment is collected. `automatic` for checkout, `manual` for invoices.',
                ),
              ),
              v.null(),
            ]),
            v.description(
              'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
            ),
          ),
          billing_details: v.union([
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
          current_billing_period: v.pipe(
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
              'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
            ),
          ),
          billing_cycle: v.pipe(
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
              'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
            ),
          ),
          scheduled_change: v.union([
            v.pipe(
              v.object({
                action: v.pipe(
                  v.picklist(['cancel', 'pause', 'resume']),
                  v.description(
                    "Kind of change that's scheduled to be applied to this subscription.",
                  ),
                ),
                effective_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'RFC 3339 datetime string of when this scheduled change takes effect.',
                  ),
                  v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
                ),
                resume_at: v.pipe(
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
                    'RFC 3339 datetime string of when a paused subscription should resume. Only used for `pause` scheduled changes.',
                  ),
                ),
              }),
              v.description(
                "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
              ),
            ),
            v.null(),
          ]),
          items: v.array(
            v.pipe(
              v.object({
                status: v.pipe(
                  v.picklist(['active', 'inactive', 'trialing']),
                  v.description('Status of this subscription item. Set automatically by Paddle.'),
                ),
                quantity: v.pipe(
                  v.pipe(v.number(), v.minValue(1)),
                  v.description('Quantity of this item on the subscription.'),
                ),
                recurring: v.pipe(
                  v.boolean(),
                  v.description('Whether this is a recurring item. `false` if one-time.'),
                ),
                created_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'RFC 3339 datetime string of when this item was added to this subscription.',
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
                    'RFC 3339 datetime string of when this item was last updated on this subscription.',
                  ),
                  v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
                ),
                previously_billed_at: v.pipe(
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
                  v.description('RFC 3339 datetime string of when this item was last billed.'),
                ),
                next_billed_at: v.pipe(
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
                    'RFC 3339 datetime string of when this item is next scheduled to be billed.',
                  ),
                ),
                trial_dates: v.pipe(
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
                  v.description('Trial dates for this item.'),
                ),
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
                  v.description(
                    'Related price entity for this item. This reflects the price entity at the time it was added to the subscription.',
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
                    'Related product entity for this item. This reflects the product entity at the time it was added to the subscription.',
                  ),
                ),
              }),
              v.description('Represents a subscription item.'),
            ),
          ),
          consent_requirements: v.pipe(
            v.union([
              v.array(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.regex(/^subconreq_[a-z\d]{26}$/)),
                      v.description(
                        'Unique Paddle ID for this subscription consent requirement entity, prefixed with `subconreq_`.',
                      ),
                      v.metadata({ examples: ['subconreq_01gm302t81w94gyjpjpqypkzkf'] }),
                    ),
                    requirement: v.pipe(
                      v.picklist(['trial_ending', 'introductory_discount_ending']),
                      v.description('Type of consent required for successful renewal.'),
                    ),
                    status: v.pipe(
                      v.picklist(['pending', 'granted', 'voided']),
                      v.description('Status of this consent requirement.'),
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
                    consent_period: v.pipe(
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
                        'Period during which consent for this subscription can be granted. `null` if there is no `next_billed_at` or the consent requirement does not apply to the current billing period.',
                      ),
                    ),
                    granted_at: v.pipe(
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
                        'RFC 3339 datetime string of when the customer granted their consent. `null` if not yet granted.',
                      ),
                    ),
                    voided_at: v.pipe(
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
                        'RFC 3339 datetime string of when consent was voided or no longer required. `null` if not voided.',
                      ),
                    ),
                  }),
                  v.description(
                    'Represents a specific condition under which explicit customer consent is, or was, mandated for a subscription renewal.',
                  ),
                ),
              ),
              v.null(),
            ]),
            v.description(
              "List of active consent requirements for the subscription's current billing period.",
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
          transaction_id: v.pipe(
            v.pipe(v.string(), v.regex(/^txn_[a-z\d]{26}$/)),
            v.description('Unique Paddle ID for this transaction entity, prefixed with `txn_`.'),
            v.metadata({ examples: ['txn_01h04vsbhqc62t8hmd4z3b578c'] }),
          ),
        }),
        v.description('New or changed entity.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
