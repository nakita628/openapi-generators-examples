import { os } from '@orpc/server'
import * as v from 'valibot'

export const postExportChatInviteLink = os
  .route({
    method: 'POST',
    path: '/exportChatInviteLink',
    description:
      'Use this method to generate a new invite link for a chat; any previously generated link is revoked. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns the new invite link as *String* on success.',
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
  .output(v.object({ ok: v.optional(v.boolean(), true), result: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
