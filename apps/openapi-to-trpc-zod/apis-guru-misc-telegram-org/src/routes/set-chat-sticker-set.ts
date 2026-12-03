import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const setChatStickerSetRouter = t.router({
  postSetChatStickerSet: t.procedure
    .input(
      z.object({
        chat_id: z
          .union([z.int(), z.string()])
          .meta({
            description:
              'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
          }),
        sticker_set_name: z
          .string()
          .meta({ description: 'Name of the sticker set to be set as the group sticker set' }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
