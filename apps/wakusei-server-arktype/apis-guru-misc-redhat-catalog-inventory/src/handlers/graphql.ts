import { os } from '@orpc/server'
import { GraphQLRequestSchema, GraphQLResponseSchema } from '../components'

export const postGraphql = os
  .route({
    method: 'POST',
    path: '/graphql',
    summary: 'Perform a GraphQL Query',
    description: 'Performs a GraphQL Query',
    successDescription: 'GraphQL Query Response',
  })
  .input(GraphQLRequestSchema)
  .output(GraphQLResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
