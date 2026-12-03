import { os } from '@orpc/server'
import { NetworkSchema } from '../components'

export const getNetwork = os
  .route({
    method: 'GET',
    path: '/network',
    tags: ['Network'],
    summary: 'Get network topology',
    description: 'Get a list of all Meilisearch instances currently known to this instance.',
    successDescription: 'Known nodes are returned',
  })
  .output(NetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNetwork = os
  .route({
    method: 'PATCH',
    path: '/network',
    tags: ['Network'],
    summary: 'Configure Network',
    description: 'Add or remove nodes from network.',
    successDescription: 'New network state is returned',
  })
  .input(NetworkSchema)
  .output(NetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
