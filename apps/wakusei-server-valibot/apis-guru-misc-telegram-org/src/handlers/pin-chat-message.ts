import { os } from '@orpc/server'
import * as v from 'valibot'

export const postPinChatMessage = os
  .route({
    method: 'POST',
    path: '/pinChatMessage',
    description:
      "Use this method to add a message to the list of pinned messages in a chat. If the chat is not a private chat, the bot must be an administrator in the chat for this to work and must have the 'can\\_pin\\_messages' admin right in a supergroup or 'can\\_edit\\_messages' admin right in a channel. Returns *True* on success.",
  })
  .input(
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      disable_notification: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass *True*, if it is not necessary to send a notification to all chat members about the new pinned message. Notifications are always disabled in channels and private chats.',
          ),
        ),
      ),
      message_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Identifier of a message to pin'),
      ),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
