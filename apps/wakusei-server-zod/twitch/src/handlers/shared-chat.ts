import { os } from '@orpc/server'
import * as z from 'zod'
import { GetSharedChatSessionResponseSchema } from '../components'

export const getSharedChatSession = os
  .route({
    method: 'GET',
    path: '/shared_chat/session',
    tags: ['Chat'],
    summary: 'Retrieves the active shared chat session for a channel.',
    description:
      'Retrieves the active shared chat session for a channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/cli/token-command/#app-access-token) or [user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).',
    successDescription:
      'Successfully retrieved the shared chat session. Returns an empty array if the broadcaster\\_id in the request isn’t in a shared chat session.',
  })
  .input(z.object({ broadcaster_id: z.string() }))
  .output(GetSharedChatSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
