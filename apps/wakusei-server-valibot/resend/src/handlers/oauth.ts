import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListOAuthGrantsResponseSchema, RevokeOAuthGrantResponseSchema } from '../components'

export const getOauthGrants = os
  .route({
    method: 'GET',
    path: '/oauth/grants',
    tags: ['OAuth'],
    summary: 'Retrieve a list of OAuth grants',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(v.object({ oauth_grant_id: v.string() }))
  .output(RevokeOAuthGrantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
