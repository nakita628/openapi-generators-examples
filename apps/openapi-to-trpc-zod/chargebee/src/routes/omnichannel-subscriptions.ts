import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OmnichannelSubscriptionSchema, OmnichannelTransactionSchema } from '../components'

const t = initTRPC.create()

export const omnichannelSubscriptionsRouter = t.router({
  postOmnichannelSubscriptionsOmnichannelSubscriptionIdMove: t.procedure
    .input(z.object({ 'omnichannel-subscription-id': z.string() }))
    .output(
      z
        .object({
          omnichannel_subscription: OmnichannelSubscriptionSchema.meta({
            description: 'Resource object representing Omnichannel subscription\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOmnichannelSubscriptionsOmnichannelSubscriptionId: t.procedure
    .input(z.object({ 'omnichannel-subscription-id': z.string() }))
    .output(
      z
        .object({
          omnichannel_subscription: OmnichannelSubscriptionSchema.meta({
            description: 'Resource object representing Omnichannel subscription\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOmnichannelSubscriptionsOmnichannelSubscriptionIdOmnichannelTransactions: t.procedure
    .input(
      z.object({
        'omnichannel-subscription-id': z.string(),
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
                  omnichannel_transaction: OmnichannelTransactionSchema.meta({
                    description: 'Resource object representing omnichannel_transaction',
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
  getOmnichannelSubscriptions: t.procedure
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
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['8gsnbYfsMLds'], deprecated: false })
          .exactOptional(),
        id: z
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
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['os_1mLYRDcVIHV1nd3'], deprecated: false })
          .exactOptional(),
        id_at_source: z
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
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['2000001162945130'], deprecated: false })
          .exactOptional(),
        updated_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1777556762'], deprecated: false })
          .exactOptional(),
        purchased_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1777556271'], deprecated: false })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .enum(['created_at', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .enum(['created_at', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
          .exactOptional(),
        omnichannel_subscription_item: z
          .object({
            status: z
              .object({
                is: z
                  .enum([
                    'active',
                    'expired',
                    'cancelled',
                    'in_dunning',
                    'in_grace_period',
                    'paused',
                  ])
                  .meta({
                    description:
                      '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
                    examples: [null],
                  })
                  .exactOptional(),
                is_not: z
                  .enum([
                    'active',
                    'expired',
                    'cancelled',
                    'in_dunning',
                    'in_grace_period',
                    'paused',
                  ])
                  .meta({
                    description:
                      '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
                    examples: [null],
                  })
                  .exactOptional(),
                in: z
                  .enum([
                    'active',
                    'expired',
                    'cancelled',
                    'in_dunning',
                    'in_grace_period',
                    'paused',
                  ])
                  .meta({
                    description:
                      '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
                    examples: [null],
                  })
                  .exactOptional(),
                not_in: z
                  .enum([
                    'active',
                    'expired',
                    'cancelled',
                    'in_dunning',
                    'in_grace_period',
                    'paused',
                  ])
                  .meta({
                    description:
                      '* `active` - active\n* `expired` - expired\n* `cancelled` - cancelled\n* `in_dunning` - in_dunning\n* `in_grace_period` - in_grace_period\n* `paused` - paused',
                    examples: [null],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "Status of the `omnichannel_subscription_item`.\n[Learn more](omnichannel_statuses)\nabout status and their mapping with the store's status.\n",
                examples: ['active'],
                deprecated: false,
              })
              .exactOptional(),
            item_id_at_source: z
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
              .meta({
                description:
                  'Product ID in the [`source`](omnichannel_subscriptions#omnichannel_subscription_source).\n',
                examples: ['gold'],
                deprecated: false,
              })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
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
                  omnichannel_subscription: OmnichannelSubscriptionSchema.meta({
                    description: 'Resource object representing omnichannel_subscription',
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
})
