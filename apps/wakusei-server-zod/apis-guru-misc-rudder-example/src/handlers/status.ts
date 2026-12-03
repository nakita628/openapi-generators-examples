import { os } from '@orpc/server'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['Status'],
    summary: 'Check if Rudder is alive',
    description:
      "An unauthenticated API to check if Rudder web application is up and running. Be careful: this API does not follow other Rudder's API convention: \n- it is not versioned, so the path is just `/api/status`;\n- it returns a plain text message.",
    successDescription: 'OK status message',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
