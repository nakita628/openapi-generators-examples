import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const setStickerPositionInSetRouter = t.router({
  postSetStickerPositionInSet: t.procedure
    .input(
      v.object({
        position: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('New sticker position in the set, zero-based'),
        ),
        sticker: v.pipe(v.string(), v.description('File identifier of the sticker')),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
