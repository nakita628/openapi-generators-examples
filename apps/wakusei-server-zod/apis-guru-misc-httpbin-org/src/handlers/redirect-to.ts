import { os } from '@orpc/server'
import * as z from 'zod'

export const getRedirectTo = os
  .route({
    method: 'GET',
    path: '/redirect-to',
    tags: ['Redirects'],
    summary: '302/3XX Redirects to the given URL.',
  })
  .input(
    z.object({
      url: z.string(),
      status_code: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
