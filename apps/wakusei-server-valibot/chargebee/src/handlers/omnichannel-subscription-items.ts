import { os } from '@orpc/server'
import * as v from 'valibot'
import { OmnichannelSubscriptionItemScheduledChangeSchema } from '../components'

export const getOmnichannelSubscriptionItemsOmnichannelSubscriptionItemIdScheduledChanges = os
  .route({
    method: 'GET',
    path: '/omnichannel_subscription_items/{omnichannel-subscription-item-id}/scheduled_changes',
    tags: ['omnichannel_subscription_items'],
    summary: 'List scheduled changes for omnichannel subscription item',
    description:
      'Returns scheduled changes for the specified `omnichannel_subscription_item`.\n\nScheduled changes are created when the store will apply a product or pause change later (typically at term end), for example:\n\n* **Apple App Store** : Scheduled **downgrade** within the same subscription group.\n* **Google Play Store** : Product changes using the **`DEFERRED`** replacement mode. Immediate changes (`CHARGE_PRORATED_PRICE`) do **not** create a scheduled-change resource.\n\nUse this API when [`has_scheduled_changes`](/docs/api/omnichannel_subscription_items/omnichannel_subscription_item-object#has_scheduled_changes) is `true`. See also [`omnichannel_subscription_item_scheduled_change`](/docs/api/omnichannel_subscription_item_scheduled_changes) and [omnichannel events](/docs/api/omnichannel_events).\n',
  })
  .input(
    v.object({
      'omnichannel-subscription-item-id': v.string(),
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
                omnichannel_subscription_item_scheduled_change: v.pipe(
                  OmnichannelSubscriptionItemScheduledChangeSchema,
                  v.description(
                    'Resource object representing omnichannel_subscription_item_scheduled_change',
                  ),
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
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
