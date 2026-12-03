import { os } from '@orpc/server'

export const getWebauth = os
  .route({
    method: 'GET',
    path: '/webauth',
    tags: ['Authentication', 'Transfer'],
    summary: 'First step to establish an oAuth2 connection.',
    description:
      'The route encapsulate 2 functionalities: 1. Create or update a connection through oAuth2 session.<br><br>2. Execute a transfer through OAuth2 session.',
    successDescription: 'standard HTTP response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
