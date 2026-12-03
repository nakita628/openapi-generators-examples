import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSetChatPhoto = os
  .route({
    method: 'POST',
    path: '/setChatPhoto',
    description:
      "Use this method to set a new profile photo for the chat. Photos can't be changed for private chats. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.",
  })
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
