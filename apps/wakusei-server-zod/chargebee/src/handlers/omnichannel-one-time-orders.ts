import { os } from '@orpc/server'
import * as z from 'zod'
import { OmnichannelOneTimeOrderSchema } from '../components'

export const getOmnichannelOneTimeOrders = os
  .route({
    method: 'GET',
    path: '/omnichannel_one_time_orders',
    tags: ['omnichannel_one_time_orders'],
    summary: 'List omnichannel one time orders',
    description:
      'Returns a list of `omnichannel_one_time_order` objects. Filter by `customer_id` or `source` (`apple_app_store` / `google_play_store`).\n\nUse this together with [record a purchase](/docs/api/recorded_purchases/record-a-purchase) and webhook events such as `omnichannel_one_time_order_created` to reconcile one-time purchases.\n',
  })
  .input(
    z.object({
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
      source: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['apple_app_store'], deprecated: false }),
        )
        .exactOptional(),
      customer_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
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
            .meta({ examples: ['8gsnbYfsMLds'], deprecated: false }),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOmnichannelOneTimeOrdersOmnichannelOneTimeOrderId = os
  .route({
    method: 'GET',
    path: '/omnichannel_one_time_orders/{omnichannel-one-time-order-id}',
    tags: ['omnichannel_one_time_orders'],
    summary: 'Retrieve a one time order',
    description:
      'Retrieves an `omnichannel_one_time_order` by its Chargebee `id`.\n\nYou can obtain the ID from:\n\n* A successful [record a purchase](/docs/api/recorded_purchases/record-a-purchase) response (`linked_omnichannel_one_time_orders`)\n* The [list omnichannel one-time orders](/docs/api/omnichannel_one_time_orders/list-omnichannel-one-time-orders) API\n* Omnichannel webhook events such as `omnichannel_one_time_order_created`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
