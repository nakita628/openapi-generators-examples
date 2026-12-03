import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StickerSetSchema } from '../components'

const t = initTRPC.create()

export const getStickerSetRouter = t.router({
  postGetStickerSet: t.procedure
    .input(z.object({ name: z.string().meta({ description: 'Name of the sticker set' }) }))
    .output(z.object({ ok: z.boolean().default(true), result: StickerSetSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
