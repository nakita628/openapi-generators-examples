import { os } from '@orpc/server'
import { type } from 'arktype'
import { OauthConnectionListSchema, OauthConnectionSchema } from '../components'

export const getOauthConnections = os
  .route({
    method: 'GET',
    path: '/oauth_connections',
    summary: 'List OAuth Connections',
    successDescription: 'OAuth Connection List',
  })
  .input(
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
    }),
  )
  .output(OauthConnectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthConnectionsOauthConnectionId = os
  .route({
    method: 'GET',
    path: '/oauth_connections/{oauth_connection_id}',
    summary: 'Retrieve an OAuth Connection',
    successDescription: 'OAuth Connection',
  })
  .input(
    type({
      oauth_connection_id: type('string').describe('The identifier of the OAuth Connection.'),
    }),
  )
  .output(OauthConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
