import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OmnichannelOneTimeOrderSchema } from '../components'

const t = initTRPC.create()

export const omnichannelOneTimeOrdersRouter = t.router({
  getOmnichannelOneTimeOrders: t.procedure
    .input(
      z.object({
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
        source: z
          .object({
            is: z
              .enum(['apple_app_store', 'google_play_store', 'roku', 'amazon_app_store'])
              .meta({
                description:
                  '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['apple_app_store', 'google_play_store', 'roku', 'amazon_app_store'])
              .meta({
                description:
                  '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['apple_app_store', 'google_play_store', 'roku', 'amazon_app_store'])
              .meta({
                description:
                  '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['apple_app_store', 'google_play_store', 'roku', 'amazon_app_store'])
              .meta({
                description:
                  '* `apple_app_store` - Source of the app is apple app store\n* `google_play_store` - Source of the app is google play store\n* `roku` - Source of the app is roku\n* `amazon_app_store` - Source of the app is amazon app store',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['apple_app_store'], deprecated: false })
          .exactOptional(),
        customer_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['8gsnbYfsMLds'], deprecated: false })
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
                  omnichannel_one_time_order: OmnichannelOneTimeOrderSchema.meta({
                    description: 'Resource object representing omnichannel_one_time_order',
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
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOmnichannelOneTimeOrdersOmnichannelOneTimeOrderId: t.procedure
    .input(z.object({ 'omnichannel-one-time-order-id': z.string() }))
    .output(
      z
        .object({
          omnichannel_one_time_order: OmnichannelOneTimeOrderSchema.meta({
            description: 'Resource object representing omnichannel_one_time_order\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
