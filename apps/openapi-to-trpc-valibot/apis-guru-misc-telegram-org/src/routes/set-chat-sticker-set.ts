import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const setChatStickerSetRouter = t.router({
  postSetChatStickerSet: t.procedure
    .input(
      v.object({
        chat_id: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.string()]),
          v.description(
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
          ),
        ),
        sticker_set_name: v.pipe(
          v.string(),
          v.description('Name of the sticker set to be set as the group sticker set'),
        ),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
