import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'omnichannel-subscription-item-id': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          omnichannel_subscription_item_scheduled_change:
            OmnichannelSubscriptionItemScheduledChangeSchema.describe(
              'Resource object representing omnichannel_subscription_item_scheduled_change',
            ),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
