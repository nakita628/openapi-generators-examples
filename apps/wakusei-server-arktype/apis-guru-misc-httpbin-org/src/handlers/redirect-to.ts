import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRedirectTo = os
  .route({
    method: 'GET',
    path: '/redirect-to',
    tags: ['Redirects'],
    summary: '302/3XX Redirects to the given URL.',
  })
  .input(
    type({
      url: type('string'),
      'status_code?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
