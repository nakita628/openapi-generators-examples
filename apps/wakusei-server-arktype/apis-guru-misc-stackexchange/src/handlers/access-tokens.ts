import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAccessTokensAccessTokens = os
  .route({
    method: 'GET',
    path: '/access-tokens/{accessTokens}',
    description:
      'Reads the properties for a set of access tokens.\n \n{accessTokens} can contain up to 20 access tokens. These are obtained by authenticating a user using OAuth 2.0.\n \nThis method returns a list of access_tokens.\n',
  })
  .input(
    type({
      accessTokens: type('string'),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': type('string'),
      'callback?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccessTokensAccessTokensInvalidate = os
  .route({
    method: 'GET',
    path: '/access-tokens/{accessTokens}/invalidate',
    description:
      'Immediately expires the access tokens passed. This method is meant to allow an application to discard any active access tokens it no longer needs.\n \n{accessTokens} can contain up to 20 access tokens. These are obtained by authenticating a user using OAuth 2.0.\n \nThis method returns a list of access_tokens.\n',
  })
  .input(
    type({
      accessTokens: type('string'),
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': type('string'),
      'callback?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
