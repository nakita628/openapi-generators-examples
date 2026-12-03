import { os } from '@orpc/server'
import { type } from 'arktype'
import { OAuthAuthenticationSchema, PaginationSchema, PolicySchema } from '../components'

export const postOauthAuthenticationsList = os
  .route({
    method: 'POST',
    path: '/oauthAuthentications.list',
    tags: ['OAuthAuthentications'],
    summary: 'List accessible OAuth authentications',
    description:
      'List all OAuth authentications for the current user. These represent the third-party applications that the user has authorized to access their account.',
  })
  .input(PaginationSchema)
  .output(
    type({
      'data?': type(OAuthAuthenticationSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
