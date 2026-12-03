import { os } from '@orpc/server'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/Settings/',
    tags: [''],
    description: 'Get the common settings used by the Bungie.Net environment.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
