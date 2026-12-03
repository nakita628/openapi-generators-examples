import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GiftSchema, InvoiceSchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const giftsRouter = t.router({
  postGiftsCreateForItems: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftsGiftIdCancel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftsGiftIdUpdateGift: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifts: t.procedure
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
        status: z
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
          .meta({ examples: ['claimed'], deprecated: false })
          .exactOptional(),
        gift_receiver: z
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
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        gifter: z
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftsGiftId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftsGiftIdClaim: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
