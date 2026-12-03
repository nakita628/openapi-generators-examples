import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StickerSetSchema } from '../components'

const t = initTRPC.create()

export const getStickerSetRouter = t.router({
  postGetStickerSet: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.description('Name of the sticker set')) }))
    .output(v.object({ ok: v.optional(v.boolean(), true), result: StickerSetSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
