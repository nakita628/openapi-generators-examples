import { os } from '@orpc/server'
import * as z from 'zod'
import { GiftSchema, InvoiceSchema, SubscriptionSchema } from '../components'

export const postGiftsCreateForItems = os
  .route({
    method: 'POST',
    path: '/gifts/create_for_items',
    tags: ['gifts'],
    summary: 'Create a gift subscription for items',
    description:
      'Create a gift subscription with items like plans, addons, or charges and gift it to an existing customer.\n',
  })
  .output(
    z
      .object({
        gift: GiftSchema.meta({ description: 'Resource object representing gift\n' }),
        subscription: SubscriptionSchema.meta({
          description: 'Resource object representing subscription\n',
        }),
        invoice: InvoiceSchema.meta({
          description: 'Resource object representing invoice\n',
        }).exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftsGiftIdCancel = os
  .route({
    method: 'POST',
    path: '/gifts/{gift-id}/cancel',
    tags: ['gifts'],
    summary: 'Cancel a gift',
    description:
      "This API allows to cancel gifts. Only gift in 'scheduled' and 'unclaimed' states can be cancelled.\n",
  })
  .input(z.object({ 'gift-id': z.string() }))
  .output(
    z
      .object({
        gift: GiftSchema.meta({ description: 'Resource object representing gift\n' }),
        subscription: SubscriptionSchema.meta({
          description: 'Resource object representing subscription\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftsGiftIdUpdateGift = os
  .route({
    method: 'POST',
    path: '/gifts/{gift-id}/update_gift',
    tags: ['gifts'],
    summary: 'Update a gift',
    description:
      'Updates the attributes of a gift.  \n\n### Prerequisites \\& Constraints\n\n* The gift must be in the `scheduled` [status](/docs/api/gifts/gift-object#status).\n',
  })
  .input(z.object({ 'gift-id': z.string() }))
  .output(
    z
      .object({
        gift: GiftSchema.meta({ description: 'Resource object representing gift\n' }),
        subscription: SubscriptionSchema.meta({
          description: 'Resource object representing subscription\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGifts = os
  .route({
    method: 'GET',
    path: '/gifts',
    tags: ['gifts'],
    summary: 'List gifts',
    description: 'Retrieves the list of gifts.\n',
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
      status: z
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
                .enum(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired'])
                .meta({
                  description:
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired'])
                .meta({
                  description:
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired'])
                .meta({
                  description:
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired'])
                .meta({
                  description:
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['claimed'], deprecated: false }),
        )
        .exactOptional(),
      gift_receiver: z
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
              email: z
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
                    'Email of the receiver. All gift related emails are sent to this email.\n',
                  examples: ['john@test.com'],
                  deprecated: false,
                })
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
                .meta({
                  description: 'Receiver customer id.\n',
                  examples: ['1xRt6ifdr'],
                  deprecated: false,
                })
                .exactOptional(),
            })
            .meta({ examples: [null], deprecated: false }),
        )
        .exactOptional(),
      gifter: z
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
                .meta({
                  description: 'Gifter customer id.\n',
                  examples: ['1xRt6ifdr'],
                  deprecated: false,
                })
                .exactOptional(),
            })
            .meta({ examples: [null], deprecated: false }),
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
                gift: GiftSchema.meta({ description: 'Resource object representing gift' }),
                subscription: SubscriptionSchema.meta({
                  description: 'Resource object representing subscription',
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

export const getGiftsGiftId = os
  .route({
    method: 'GET',
    path: '/gifts/{gift-id}',
    tags: ['gifts'],
    summary: 'Retrieve a gift',
    description:
      "Retrieves a gift subscription. This API accepts the gift 'id' and returns the gift along with the subscription.\n",
  })
  .input(z.object({ 'gift-id': z.string() }))
  .output(
    z
      .object({
        gift: GiftSchema.meta({ description: 'Resource object representing gift\n' }),
        subscription: SubscriptionSchema.meta({
          description: 'Resource object representing subscription\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGiftsGiftIdClaim = os
  .route({
    method: 'POST',
    path: '/gifts/{gift-id}/claim',
    tags: ['gifts'],
    summary: 'Claim a gift',
    description:
      "Claiming a gift will move the status to 'claimed'. Only gifts in 'unclaimed' state can be claimed.\n",
  })
  .input(z.object({ 'gift-id': z.string() }))
  .output(
    z
      .object({
        gift: GiftSchema.meta({ description: 'Resource object representing gift\n' }),
        subscription: SubscriptionSchema.meta({
          description: 'Resource object representing subscription\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
