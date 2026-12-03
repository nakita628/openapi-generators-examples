import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSearchContactsListsQQ = os
  .route({
    method: 'GET',
    path: '/search/contacts-lists?q={q}',
    tags: ['Search'],
    summary: 'Search Contacts-Lists',
  })
  .input(v.object({ q: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
