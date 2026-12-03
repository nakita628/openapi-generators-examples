import { os } from '@orpc/server'
import { RelationshipNamespacesSchema } from '../components'

export const getNamespaces = os
  .route({
    method: 'GET',
    path: '/namespaces',
    tags: ['relationship'],
    summary: 'Query namespaces',
    description: 'Get all namespaces',
    successDescription: 'relationshipNamespaces',
  })
  .output(RelationshipNamespacesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
