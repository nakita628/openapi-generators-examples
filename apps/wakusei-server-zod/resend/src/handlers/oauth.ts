import { os } from '@orpc/server'
import * as z from 'zod'
import { ListOAuthGrantsResponseSchema, RevokeOAuthGrantResponseSchema } from '../components'

export const getOauthGrants = os
  .route({
    method: 'GET',
    path: '/oauth/grants',
    tags: ['OAuth'],
    summary: 'Retrieve a list of OAuth grants',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
    }),
  )
  .output(ListOAuthGrantsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOauthGrantsOauthGrantId = os
  .route({
    method: 'DELETE',
    path: '/oauth/grants/{oauth_grant_id}',
    tags: ['OAuth'],
    summary: 'Revoke an OAuth grant',
  })
  .input(z.object({ oauth_grant_id: z.string() }))
  .output(RevokeOAuthGrantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
