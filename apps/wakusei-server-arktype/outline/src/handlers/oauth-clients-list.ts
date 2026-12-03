import { os } from '@orpc/server'
import { type } from 'arktype'
import { OAuthClientSchema, PaginationSchema, PolicySchema } from '../components'

export const postOauthClientsList = os
  .route({
    method: 'POST',
    path: '/oauthClients.list',
    tags: ['OAuthClients'],
    summary: 'List accessible OAuth clients',
    description:
      'List all OAuth clients that the authenticated user has access to. This includes both clients created by the user and published clients available to the workspace.',
  })
  .input(PaginationSchema)
  .output(
    type({
      'data?': type(OAuthClientSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
