import { os } from '@orpc/server'

export const getContacts = os
  .route({ method: 'GET', path: '/contacts', tags: ['contacts'], summary: 'List contacts' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
