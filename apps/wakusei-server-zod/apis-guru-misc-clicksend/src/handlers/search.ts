import { os } from '@orpc/server'
import * as z from 'zod'

export const getSearchContactsListsQQ = os
  .route({
    method: 'GET',
    path: '/search/contacts-lists?q={q}',
    tags: ['Search'],
    summary: 'Search Contacts-Lists',
  })
  .input(z.object({ q: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
