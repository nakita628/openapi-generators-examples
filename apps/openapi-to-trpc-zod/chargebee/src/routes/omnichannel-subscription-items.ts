import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OmnichannelSubscriptionItemScheduledChangeSchema } from '../components'

const t = initTRPC.create()

export const omnichannelSubscriptionItemsRouter = t.router({
  getOmnichannelSubscriptionItemsOmnichannelSubscriptionItemIdScheduledChanges: t.procedure
    .input(
      z.object({
        'omnichannel-subscription-item-id': z.string(),
        limit: z
          .int32()
          .min(1)
          .max(100)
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
