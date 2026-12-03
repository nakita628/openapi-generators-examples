import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  postConversationsConversationIdOffer: t.procedure
    .input(
      z.object({
        conversation_id: z.string(),
        country_code: z.string().exactOptional(),
        layaway_terms_slug: z.string().exactOptional(),
        message: z
          .string()
          .meta({ description: 'Message to include with counter offer' })
          .exactOptional(),
        offer_items: z
          .array(
            z.object({ listing_id: z.string(), price: z.string(), shipping_price: z.string() }),
          )
          .exactOptional(),
        price: z
          .object({
            amount: z
              .string()
              .meta({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
            currency: z
              .enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'])
              .meta({ description: 'The currency the money will be expressed in' }),
          })
          .exactOptional(),
        quantity: z.string().exactOptional(),
        recipient_id: z
          .string()
          .meta({
            description:
              'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
          })
          .exactOptional(),
        region_code: z.string().exactOptional(),
        shipping_price: z
          .object({
            amount: z
              .string()
              .meta({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
            currency: z
              .enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'])
              .meta({ description: 'The currency the money will be expressed in' }),
          })
          .meta({ description: 'Shipping price (sellers only)' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIdOffer: t.procedure
    .input(
      z.object({
        id: z.string(),
        message: z
          .string()
          .meta({ description: 'Message to include with counter offer' })
          .exactOptional(),
        price: z.string().meta({ description: 'Offer price' }),
        shipping_price: z
          .string()
          .meta({ description: 'Shipping price (sellers only)' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
