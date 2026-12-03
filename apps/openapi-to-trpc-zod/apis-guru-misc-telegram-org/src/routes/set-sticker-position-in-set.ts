import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const setStickerPositionInSetRouter = t.router({
  postSetStickerPositionInSet: t.procedure
    .input(
      z.object({
        position: z.int().meta({ description: 'New sticker position in the set, zero-based' }),
        sticker: z.string().meta({ description: 'File identifier of the sticker' }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
