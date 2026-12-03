import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAgentsServerSessionsSessionIdChat = os
  .route({
    method: 'POST',
    path: '/agents/server/sessions/{session_id}/chat',
    tags: ['chat'],
    summary: 'Run Headless Agent',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(v.object({ session_id: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
