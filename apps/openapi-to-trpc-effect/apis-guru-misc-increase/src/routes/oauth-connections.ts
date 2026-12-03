import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OauthConnectionListSchema, OauthConnectionSchema } from '../components'

const t = initTRPC.create()

export const oauthConnectionsRouter = t.router({
  getOauthConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OauthConnectionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthConnectionsOauthConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_connection_id: Schema.String.annotate({
            description: 'The identifier of the OAuth Connection.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OauthConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
