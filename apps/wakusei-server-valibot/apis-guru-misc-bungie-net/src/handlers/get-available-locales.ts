import { os } from '@orpc/server'

export const getGetAvailableLocales = os
  .route({
    method: 'GET',
    path: '/GetAvailableLocales/',
    tags: [''],
    description: 'List of available localization cultures',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
