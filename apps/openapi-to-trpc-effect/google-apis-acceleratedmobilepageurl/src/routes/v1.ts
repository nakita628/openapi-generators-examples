import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetAmpUrlsResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AmpUrlsBatchGet: t.procedure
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
          lookupStrategy: Schema.optionalKey(
            Schema.Literals(['FETCH_LIVE_DOC', 'IN_INDEX_DOC']).annotate({
              description: 'The lookup_strategy being requested.',
            }),
          ),
          urls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of URLs to look up for the paired AMP URLs. The URLs are case-sensitive. Up to 50 URLs per lookup (see [Usage Limits](/amp/cache/reference/limits)).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetAmpUrlsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
