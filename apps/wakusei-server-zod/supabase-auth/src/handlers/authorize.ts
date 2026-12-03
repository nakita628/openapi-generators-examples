import { os } from '@orpc/server'
import * as z from 'zod'

export const getAuthorize = os
  .route({
    method: 'GET',
    path: '/authorize',
    tags: ['oauth-client'],
    summary: 'Redirects to an external OAuth provider. Usually for use as clickable links.',
  })
  .input(
    z.object({
      provider: z.string().regex(/^[a-zA-Z0-9]+$/),
      scopes: z.string().regex(/[^ ]+( +[^ ]+)*/),
      invite_token: z.string().exactOptional(),
      redirect_to: z.url().exactOptional(),
      code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
