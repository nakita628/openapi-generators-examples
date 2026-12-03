import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'omnichannel-subscription-item-id': z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                omnichannel_subscription_item_scheduled_change:
                  OmnichannelSubscriptionItemScheduledChangeSchema.meta({
                    description:
                      'Resource object representing omnichannel_subscription_item_scheduled_change',
                  }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
