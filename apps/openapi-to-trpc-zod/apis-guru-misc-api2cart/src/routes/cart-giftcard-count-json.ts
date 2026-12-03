import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartGiftcardCountJsonRouter = t.router({
  getCartGiftcardCountJson: t.procedure
    .input(z.object({ store_id: z.string().exactOptional() }))
    .output(
      z.object({
        result: z.object({ gift_cards_count: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
