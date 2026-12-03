import { os } from '@orpc/server'
import { type } from 'arktype'

export const postExportChatInviteLink = os
  .route({
    method: 'POST',
    path: '/exportChatInviteLink',
    description:
      'Use this method to generate a new invite link for a chat; any previously generated link is revoked. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns the new invite link as *String* on success.',
  })
  .input(
    type({
      chat_id: type('number.integer | string').describe(
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
    }),
  )
  .output(type({ ok: 'boolean', result: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
