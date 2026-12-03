import { os } from '@orpc/server'

export const getEventsEventSocket = os
  .route({
    method: 'GET',
    path: '/events/event-socket',
    tags: ['all', 'events'],
    description:
      'Retrieve events as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
