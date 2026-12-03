import { os } from '@orpc/server'
import * as v from 'valibot'

export const getKeys = os
  .route({
    method: 'GET',
    path: '/keys',
    tags: ['Key Management'],
    summary: 'Get keys',
    description: 'Get keys',
  })
  .input(
    v.object({
      offset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0'] }))),
      limit: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeys = os
  .route({
    method: 'POST',
    path: '/keys',
    tags: ['Key Management'],
    summary: 'Create a key',
    description: 'Create a key',
  })
  .input(
    v.partial(
      v.object({
        actions: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['documents.add'] }))),
          v.metadata({ examples: [['documents.add', 'documents.delete']] }),
        ),
        description: v.pipe(
          v.string(),
          v.metadata({ examples: ['Key to add and delete documents, in `books` index.'] }),
        ),
        expiresAt: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
        indexes: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
          v.metadata({ examples: [['books']] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['docs-key'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705 = os
  .route({
    method: 'GET',
    path: '/keys/L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705',
    tags: ['Key Management'],
    summary: 'Get one key',
    description: 'Get one key',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b = os
  .route({
    method: 'DELETE',
    path: '/keys/kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b',
    tags: ['Key Management'],
    summary: 'Delete a key',
    description: 'Delete a key',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd = os
  .route({
    method: 'PATCH',
    path: '/keys/wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd',
    tags: ['Key Management'],
    summary: 'Update a key',
    description: 'Update a key',
  })
  .input(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Key to add and delete documents, but also to create indexes, in `book` index.',
            ],
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
