import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAgentsServerSessionsSessionIdChat = os
  .route({
    method: 'POST',
    path: '/agents/server/sessions/{session_id}/chat',
    tags: ['chat'],
    summary: 'Run Headless Agent',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(type({ session_id: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
