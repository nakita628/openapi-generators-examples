import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartGiftcardAddJsonRouter = t.router({
  postCartGiftcardAddJson: t.procedure
    .input(
      z.object({
        amount: z.number(),
        code: z.string().exactOptional(),
        owner_email: z.string().exactOptional(),
        recipient_email: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({ code: z.string().exactOptional(), id: z.string().exactOptional() })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
