import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OmnichannelSubscriptionSchema, OmnichannelTransactionSchema } from '../components'

const t = initTRPC.create()

export const omnichannelSubscriptionsRouter = t.router({
  postOmnichannelSubscriptionsOmnichannelSubscriptionIdMove: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOmnichannelSubscriptionsOmnichannelSubscriptionId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOmnichannelSubscriptionsOmnichannelSubscriptionIdOmnichannelTransactions: t.procedure
    .input(
      v.object({
        'omnichannel-subscription-id': v.string(),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOmnichannelSubscriptions: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        source: v.optional(
          v.pipe(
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
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1777556762'], deprecated: false }),
          ),
        ),
        purchased_at: v.optional(
          v.pipe(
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
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1777556271'], deprecated: false }),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
