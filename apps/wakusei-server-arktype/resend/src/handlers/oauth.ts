import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListOAuthGrantsResponseSchema, RevokeOAuthGrantResponseSchema } from '../components'

export const getOauthGrants = os
  .route({
    method: 'GET',
    path: '/oauth/grants',
    tags: ['OAuth'],
    summary: 'Retrieve a list of OAuth grants',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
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
  .input(type({ oauth_grant_id: type('string') }))
  .output(RevokeOAuthGrantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
