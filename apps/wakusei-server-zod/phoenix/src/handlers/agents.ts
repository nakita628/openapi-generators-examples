import { os } from '@orpc/server'
import * as z from 'zod'

export const postAgentsServerSessionsSessionIdChat = os
  .route({
    method: 'POST',
    path: '/agents/server/sessions/{session_id}/chat',
    tags: ['chat'],
    summary: 'Run Headless Agent',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(z.object({ session_id: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
