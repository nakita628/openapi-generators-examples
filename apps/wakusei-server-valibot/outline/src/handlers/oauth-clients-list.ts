import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        data: v.array(OAuthClientSchema),
        policies: v.array(PolicySchema),
        pagination: PaginationSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
