import { os } from '@orpc/server'
import * as v from 'valibot'
import { OauthConnectionListSchema, OauthConnectionSchema } from '../components'

export const getOauthConnections = os
  .route({
    method: 'GET',
    path: '/oauth_connections',
    summary: 'List OAuth Connections',
    successDescription: 'OAuth Connection List',
  })
  .input(
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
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
    v.object({
      oauth_connection_id: v.pipe(
        v.string(),
        v.description('The identifier of the OAuth Connection.'),
      ),
    }),
  )
  .output(OauthConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
