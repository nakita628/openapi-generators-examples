import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OmnichannelSubscriptionItemScheduledChangeSchema } from '../components'

const t = initTRPC.create()

export const omnichannelSubscriptionItemsRouter = t.router({
  getOmnichannelSubscriptionItemsOmnichannelSubscriptionItemIdScheduledChanges: t.procedure
    .input(
      v.object({
        'omnichannel-subscription-item-id': v.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
