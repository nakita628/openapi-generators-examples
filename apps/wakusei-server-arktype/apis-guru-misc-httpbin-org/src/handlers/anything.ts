import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAnything = os
  .route({
    method: 'GET',
    path: '/anything',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnything = os
  .route({
    method: 'POST',
    path: '/anything',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnything = os
  .route({
    method: 'PUT',
    path: '/anything',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnything = os
  .route({
    method: 'DELETE',
    path: '/anything',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAnything = os
  .route({
    method: 'PATCH',
    path: '/anything',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingAnything = os
  .route({
    method: 'GET',
    path: '/anything/{anything}',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  })
  .input(type({ anything: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingAnything = os
  .route({
    method: 'POST',
    path: '/anything/{anything}',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  })
  .input(type({ anything: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnythingAnything = os
  .route({
    method: 'PUT',
    path: '/anything/{anything}',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  })
  .input(type({ anything: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnythingAnything = os
  .route({
    method: 'DELETE',
    path: '/anything/{anything}',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  })
  .input(type({ anything: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAnythingAnything = os
  .route({
    method: 'PATCH',
    path: '/anything/{anything}',
    tags: ['Anything'],
    summary: 'Returns anything passed in request data.',
    successDescription: 'Anything passed in request',
  })
  .input(type({ anything: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
