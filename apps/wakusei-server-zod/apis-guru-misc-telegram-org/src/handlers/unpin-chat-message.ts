import { os } from '@orpc/server'
import * as z from 'zod'

export const postUnpinChatMessage = os
  .route({
    method: 'POST',
    path: '/unpinChatMessage',
    description:
      "Use this method to remove a message from the list of pinned messages in a chat. If the chat is not a private chat, the bot must be an administrator in the chat for this to work and must have the 'can\\_pin\\_messages' admin right in a supergroup or 'can\\_edit\\_messages' admin right in a channel. Returns *True* on success.",
  })
  .input(
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      message_id: z
        .int()
        .meta({
          description:
            'Identifier of a message to unpin. If not specified, the most recent pinned message (by sending date) will be unpinned.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
