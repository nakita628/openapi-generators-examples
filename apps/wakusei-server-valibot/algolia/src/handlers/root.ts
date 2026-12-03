import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPath = os
  .route({
    method: 'GET',
    path: '/{path}',
    tags: ['search'],
    summary: 'Send requests to the Algolia REST API',
    description: 'This method lets you send requests to the Algolia REST API.',
  })
  .input(
    v.object({
      path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })),
      parameters: v.optional(v.any()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPath = os
  .route({
    method: 'POST',
    path: '/{path}',
    tags: ['search'],
    summary: 'Send requests to the Algolia REST API',
    description: 'This method lets you send requests to the Algolia REST API.',
  })
  .input(
    v.object({
      path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })),
      parameters: v.optional(v.any()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPath = os
  .route({
    method: 'PUT',
    path: '/{path}',
    tags: ['search'],
    summary: 'Send requests to the Algolia REST API',
    description: 'This method lets you send requests to the Algolia REST API.',
  })
  .input(
    v.object({
      path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })),
      parameters: v.optional(v.any()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePath = os
  .route({
    method: 'DELETE',
    path: '/{path}',
    tags: ['search'],
    summary: 'Send requests to the Algolia REST API',
    description: 'This method lets you send requests to the Algolia REST API.',
  })
  .input(
    v.object({
      path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })),
      parameters: v.optional(v.any()),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
