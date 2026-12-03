import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClientStatusResponseSchema, NodeMatcherSchema } from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2DiscoveryClientStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          nodeMatchers: Schema.optionalKey(
            Schema.Array(NodeMatcherSchema).annotate({
              description:
                'Management server can use these match criteria to identify clients. The match follows OR semantics.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
