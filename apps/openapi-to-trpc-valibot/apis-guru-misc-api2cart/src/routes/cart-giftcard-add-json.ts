import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartGiftcardAddJsonRouter = t.router({
  postCartGiftcardAddJson: t.procedure
    .input(
      v.object({
        amount: v.number(),
        code: v.optional(v.string()),
        owner_email: v.optional(v.string()),
        recipient_email: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ code: v.string(), id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
