import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartGiftcardCountJsonRouter = t.router({
  getCartGiftcardCountJson: t.procedure
    .input(v.partial(v.object({ store_id: v.string() })))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ gift_cards_count: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
