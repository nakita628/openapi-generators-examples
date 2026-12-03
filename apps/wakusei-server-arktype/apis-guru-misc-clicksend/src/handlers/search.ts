import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSearchContactsListsQQ = os
  .route({
    method: 'GET',
    path: '/search/contacts-lists?q={q}',
    tags: ['Search'],
    summary: 'Search Contacts-Lists',
  })
  .input(type({ q: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
