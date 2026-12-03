import { os } from '@orpc/server'
import * as v from 'valibot'

export const postDeleteChatPhoto = os
  .route({
    method: 'POST',
    path: '/deleteChatPhoto',
    description:
      "Use this method to delete a chat photo. Photos can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.",
  })
  .input(
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
    }),
  )
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
