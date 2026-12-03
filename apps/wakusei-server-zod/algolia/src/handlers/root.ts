import { os } from '@orpc/server'
import * as z from 'zod'

export const getPath = os
  .route({
    method: 'GET',
    path: '/{path}',
    tags: ['search'],
    summary: 'Send requests to the Algolia REST API',
    description: 'This method lets you send requests to the Algolia REST API.',
  })
  .input(
    z.object({
      path: z.string().meta({ examples: ['/keys'] }),
      parameters: z.any().exactOptional(),
    }),
  )
  .output(z.object({}))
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
    z.object({
      path: z.string().meta({ examples: ['/keys'] }),
      parameters: z.any().exactOptional(),
    }),
  )
  .output(z.object({}))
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
    z.object({
      path: z.string().meta({ examples: ['/keys'] }),
      parameters: z.any().exactOptional(),
    }),
  )
  .output(z.object({}))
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
    z.object({
      path: z.string().meta({ examples: ['/keys'] }),
      parameters: z.any().exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
