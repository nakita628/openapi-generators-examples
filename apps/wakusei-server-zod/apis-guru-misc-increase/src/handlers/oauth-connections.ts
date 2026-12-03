import { os } from '@orpc/server'
import * as z from 'zod'
import { OauthConnectionListSchema, OauthConnectionSchema } from '../components'

export const getOauthConnections = os
  .route({
    method: 'GET',
    path: '/oauth_connections',
    summary: 'List OAuth Connections',
    successDescription: 'OAuth Connection List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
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
    z.object({
      oauth_connection_id: z
        .string()
        .meta({ description: 'The identifier of the OAuth Connection.' }),
    }),
  )
  .output(OauthConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
