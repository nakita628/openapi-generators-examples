import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRedirectTo = os
  .route({
    method: 'GET',
    path: '/redirect-to',
    tags: ['Redirects'],
    summary: '302/3XX Redirects to the given URL.',
  })
  .input(
    v.object({
      url: v.string(),
      status_code: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRedirectTo = os
  .route({
    method: 'POST',
    path: '/redirect-to',
    tags: ['Redirects'],
    summary: '302/3XX Redirects to the given URL.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRedirectTo = os
  .route({
    method: 'PUT',
    path: '/redirect-to',
    tags: ['Redirects'],
    summary: '302/3XX Redirects to the given URL.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRedirectTo = os
  .route({
    method: 'DELETE',
    path: '/redirect-to',
    tags: ['Redirects'],
    summary: '302/3XX Redirects to the given URL.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRedirectTo = os
  .route({
    method: 'PATCH',
    path: '/redirect-to',
    tags: ['Redirects'],
    summary: '302/3XX Redirects to the given URL.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
