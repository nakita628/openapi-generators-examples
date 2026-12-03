import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OauthConnectionListSchema, OauthConnectionSchema } from '../components'

const t = initTRPC.create()

export const oauthConnectionsRouter = t.router({
  getOauthConnections: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        }),
      ),
    )
    .output(OauthConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthConnectionsOauthConnectionId: t.procedure
    .input(
      v.object({
        oauth_connection_id: v.pipe(
          v.string(),
          v.description('The identifier of the OAuth Connection.'),
        ),
      }),
    )
    .output(OauthConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
