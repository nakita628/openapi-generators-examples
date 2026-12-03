import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OauthConnectionListSchema, OauthConnectionSchema } from '../components'

const t = initTRPC.create()

export const oauthConnectionsRouter = t.router({
  getOauthConnections: t.procedure
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
      }),
    )
    .output(OauthConnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthConnectionsOauthConnectionId: t.procedure
    .input(
      z.object({
        oauth_connection_id: z
          .string()
          .meta({ description: 'The identifier of the OAuth Connection.' }),
      }),
    )
    .output(OauthConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
