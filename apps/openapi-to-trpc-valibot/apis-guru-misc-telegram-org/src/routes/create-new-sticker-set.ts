import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const createNewStickerSetRouter = t.router({
  postCreateNewStickerSet: t.procedure
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
