import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const handpickedRouter = t.router({
  getHandpickedSlug: t.procedure
    .input(
      z.object({
        slug: z.string(),
        query: z.string().exactOptional(),
        auction_price_max: z.float32().exactOptional(),
        category: z.string().exactOptional(),
        product_type: z.string().exactOptional(),
        conditions: z.array(z.string()).exactOptional(),
        decade: z.string().exactOptional(),
        finish: z.string().exactOptional(),
        handmade: z.boolean().exactOptional(),
        item_city: z.string().exactOptional(),
        item_country: z.string().exactOptional(),
        item_region: z.string().exactOptional(),
        item_state: z.string().exactOptional(),
        make: z.array(z.string()).exactOptional(),
        model: z.string().exactOptional(),
        must_not: z.string().exactOptional(),
        price_max: z.float32().exactOptional(),
        price_min: z.float32().exactOptional(),
        currency: z.string().exactOptional(),
        year_max: z.int().exactOptional(),
        year_min: z.int().exactOptional(),
        accepts_gift_cards: z.boolean().exactOptional(),
        preferred_seller: z.boolean().exactOptional(),
        shop: z.string().exactOptional(),
        shop_id: z.string().exactOptional(),
        listing_type: z.string().exactOptional(),
        ships_to: z.string().exactOptional(),
        exclude_auctions: z.boolean().exactOptional(),
        accepts_payment_plans: z.boolean().exactOptional(),
        watchers_count_min: z.int().exactOptional(),
        not_ids: z.array(z.string()).exactOptional(),
        local_pickup: z.boolean().exactOptional(),
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(24).exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
