import { os } from '@orpc/server'
import { AnySchema } from '../components'

export const postGraphql = os
  .route({
    method: 'POST',
    path: '/graphql',
    tags: ['graphql'],
    summary: 'GraphQL endpoint',
    description: 'Execute a GraphQL mutation.',
    successDescription: 'Any',
  })
  .output(AnySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGraphqlMutation = os
  .route({
    method: 'POST',
    path: '/graphql/mutation',
    tags: ['graphql'],
    summary: 'GraphQL endpoint',
    description: 'Execute a GraphQL mutation.',
    successDescription: 'Any',
  })
  .output(AnySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
