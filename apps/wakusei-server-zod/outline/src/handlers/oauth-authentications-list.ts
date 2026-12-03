import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      data: z.array(OAuthAuthenticationSchema).exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
