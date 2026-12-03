import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCookies = os
  .route({
    method: 'GET',
    path: '/cookies',
    tags: ['Cookies'],
    summary: 'Returns cookie data.',
    successDescription: 'Set cookies.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCookiesDelete = os
  .route({
    method: 'GET',
    path: '/cookies/delete',
    tags: ['Cookies'],
    summary: 'Deletes cookie(s) as provided by the query string and redirects to cookie list.',
    successDescription: 'Redirect to cookie list',
  })
  .input(
    v.object({
      freeform: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCookiesSet = os
  .route({
    method: 'GET',
    path: '/cookies/set',
    tags: ['Cookies'],
    summary: 'Sets cookie(s) as provided by the query string and redirects to cookie list.',
    successDescription: 'Redirect to cookie list',
  })
  .input(
    v.object({
      freeform: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCookiesSetNameValue = os
  .route({
    method: 'GET',
    path: '/cookies/set/{name}/{value}',
    tags: ['Cookies'],
    summary: 'Sets a cookie and redirects to cookie list.',
    successDescription: 'Set cookies and redirects to cookie list.',
  })
  .input(v.object({ name: v.string(), value: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
