import { os } from '@orpc/server'
import { type } from 'arktype'

export const getKeys = os
  .route({
    method: 'GET',
    path: '/keys',
    tags: ['Key Management'],
    summary: 'Get keys',
    description: 'Get keys',
  })
  .input(type({ 'offset?': type('string'), 'limit?': type('string') }))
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
    type({
      'actions?': 'string[]',
      'description?': 'string',
      'expiresAt?': 'unknown | null',
      'indexes?': 'string[]',
      'name?': 'string',
    }),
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
  .input(type({ 'description?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
