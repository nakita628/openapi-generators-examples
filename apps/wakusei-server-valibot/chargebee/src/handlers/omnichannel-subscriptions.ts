import { os } from '@orpc/server'
import * as v from 'valibot'
import { OmnichannelSubscriptionSchema, OmnichannelTransactionSchema } from '../components'

export const postOmnichannelSubscriptionsOmnichannelSubscriptionIdMove = os
  .route({
    method: 'POST',
    path: '/omnichannel_subscriptions/{omnichannel-subscription-id}/move',
    tags: ['omnichannel_subscriptions'],
    summary: 'Move an omnichannel subscription',
    description:
      "Moves an `omnichannel_subscription` to another customer in Chargebee.\n\n### Prerequisites\n\n* The target customer must already exist in Chargebee (or be creatable via your usual customer APIs before calling this operation).\n* The omnichannel subscription must already be recorded in Chargebee.\n\n### Impacts\n\n* Updates the omnichannel subscription's `customer_id` and related records to the target customer.\n* Triggers the [`omnichannel_subscription_moved_in`](/docs/api/events/webhook/omnichannel_subscription_moved_in) webhook with the new customer details.\n\nThis operation does **not** change the underlying Apple or Google purchase; it only reassigns ownership inside Chargebee.\n",
  })
  .input(v.object({ 'omnichannel-subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        omnichannel_subscription: v.pipe(
          OmnichannelSubscriptionSchema,
          v.description('Resource object representing Omnichannel subscription\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOmnichannelSubscriptionsOmnichannelSubscriptionId = os
  .route({
    method: 'GET',
    path: '/omnichannel_subscriptions/{omnichannel-subscription-id}',
    tags: ['omnichannel_subscriptions'],
    summary: 'Retrieve an omnichannel subscription',
    description:
      'Retrieves an `omnichannel_subscription` by its Chargebee `id`.\n\nYou can obtain the ID from:\n\n* A successful [record a purchase](/docs/api/recorded_purchases/record-a-purchase) response (`linked_omnichannel_subscriptions`)\n* The [list omnichannel subscriptions](/docs/api/omnichannel_subscriptions/list-omnichannel-subscriptions) API\n* Omnichannel webhook events such as `omnichannel_subscription_created`\n',
  })
  .input(v.object({ 'omnichannel-subscription-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        omnichannel_subscription: v.pipe(
          OmnichannelSubscriptionSchema,
          v.description('Resource object representing Omnichannel subscription\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOmnichannelSubscriptionsOmnichannelSubscriptionIdOmnichannelTransactions = os
  .route({
    method: 'GET',
    path: '/omnichannel_subscriptions/{omnichannel-subscription-id}/omnichannel_transactions',
    tags: ['omnichannel_subscriptions'],
    summary: 'List omnichannel transactions of an omnichannel subscription',
    description:
      "Returns the list of [`omnichannel_transaction`](/docs/api/omnichannel_transactions) objects associated with the specified `omnichannel_subscription`, including the initial purchase and subsequent renewals when available.\n\n**Apple App Store** : Each transaction's `id_at_source` is the App Store **Transaction ID** . Price and `transacted_at` are typically present.\n\n**Google Play Store** : Each transaction's `id_at_source` is the Google Play **Order ID** (typically `GPA....`), which differs from the parent subscription's purchase-token `id_at_source`. Price and `transacted_at` may be present depending on the data available from Google for that transaction.\n",
  })
  .input(
    v.object({
      'omnichannel-subscription-id': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                omnichannel_transaction: v.pipe(
                  OmnichannelTransactionSchema,
                  v.description('Resource object representing omnichannel_transaction'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOmnichannelSubscriptions = os
  .route({
    method: 'GET',
    path: '/omnichannel_subscriptions',
    tags: ['omnichannel_subscriptions'],
    summary: 'List omnichannel subscriptions',
    description:
      'Returns a list of `omnichannel_subscription` objects. Filter by Chargebee `id`, store-native `id_at_source`, `customer_id`, `source`, purchase/update timestamps, or nested item attributes.\n\n**Apple App Store** : Filter `id_at_source` with the original purchase **Transaction ID**.\n\n**Google Play Store** : Filter `id_at_source` with the subscription **purchase token** . Google may issue a new token after certain subscription changes; Chargebee updates `id_at_source` to the latest token, so use the current token when filtering.\n',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      source: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(
                v.picklist(['apple_app_store', 'google_play_store', 'roku', 'amazon_app_store']),
                v.description(
                  '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
                ),
                v.metadata({ examples: [null] }),
              ),
              is_not: v.pipe(
                v.picklist(['apple_app_store', 'google_play_store', 'roku', 'amazon_app_store']),
                v.description(
                  '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
                ),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.picklist(['apple_app_store', 'google_play_store', 'roku', 'amazon_app_store']),
                v.description(
                  '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
                ),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.picklist(['apple_app_store', 'google_play_store', 'roku', 'amazon_app_store']),
                v.description(
                  '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['apple_app_store'], deprecated: false }),
        ),
      ),
      customer_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              starts_with: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['8gsnbYfsMLds'], deprecated: false }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              starts_with: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['os_1mLYRDcVIHV1nd3'], deprecated: false }),
        ),
      ),
      id_at_source: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              is: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: [null] })),
              is_not: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              starts_with: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: [null] }),
              ),
              in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
              not_in: v.pipe(
                v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: ['2000001162945130'], deprecated: false }),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['1777556762'], deprecated: false }),
        ),
      ),
      purchased_at: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              after: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              between: v.pipe(
                v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                v.metadata({ examples: [null] }),
              ),
              before: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{10}$/)),
                v.metadata({ examples: [null] }),
              ),
              on: v.pipe(v.pipe(v.string(), v.regex(/^\d{10}$/)), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: ['1777556271'], deprecated: false }),
        ),
      ),
      sort_by: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.looseObject({
              asc: v.pipe(
                v.picklist(['created_at', 'updated_at']),
                v.metadata({ examples: [null] }),
              ),
              desc: v.pipe(
                v.picklist(['created_at', 'updated_at']),
                v.metadata({ examples: [null] }),
              ),
            }),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      omnichannel_subscription_item: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.partial(
            v.object({
              status: v.pipe(
                v.partial(
                  v.object({
                    is: v.pipe(
                      v.picklist([
                        'active',
                        'expired',
                        'cancelled',
                        'in_dunning',
                        'in_grace_period',
                        'paused',
                      ]),
                      v.description(
                        '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    is_not: v.pipe(
                      v.picklist([
                        'active',
                        'expired',
                        'cancelled',
                        'in_dunning',
                        'in_grace_period',
                        'paused',
                      ]),
                      v.description(
                        '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    in: v.pipe(
                      v.picklist([
                        'active',
                        'expired',
                        'cancelled',
                        'in_dunning',
                        'in_grace_period',
                        'paused',
                      ]),
                      v.description(
                        '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    not_in: v.pipe(
                      v.picklist([
                        'active',
                        'expired',
                        'cancelled',
                        'in_dunning',
                        'in_grace_period',
                        'paused',
                      ]),
                      v.description(
                        '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                ),
                v.description(
                  "Status of the `omnichannel_subscription_item`.\n[Learn more](omnichannel_statuses)\nabout status and their mapping with the store's status.\n",
                ),
                v.metadata({ examples: ['active'], deprecated: false }),
              ),
              item_id_at_source: v.pipe(
                v.partial(
                  v.object({
                    is: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    is_not: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                    starts_with: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                ),
                v.description(
                  'Product ID in the [`source`](omnichannel_subscriptions#omnichannel_subscription_source).\n',
                ),
                v.metadata({ examples: ['gold'], deprecated: false }),
              ),
            }),
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                omnichannel_subscription: v.pipe(
                  OmnichannelSubscriptionSchema,
                  v.description('Resource object representing omnichannel_subscription'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
