import { os } from '@orpc/server'
import * as z from 'zod'

export const postSetChatStickerSet = os
  .route({
    method: 'POST',
    path: '/setChatStickerSet',
    description:
      'Use this method to set a new group sticker set for a supergroup. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Use the field *can\\_set\\_sticker\\_set* optionally returned in [getChat](https://core.telegram.org/bots/api/#getchat) requests to check if the bot can use this method. Returns *True* on success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
