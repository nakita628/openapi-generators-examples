import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WebfontListSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Webfonts: t.procedure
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
          capability: Schema.optionalKey(
            Schema.Array(Schema.Literals(['CAPABILITY_UNSPECIFIED', 'WOFF2', 'VF'])),
          ),
          family: Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(
            Schema.Literals(['SORT_UNDEFINED', 'ALPHA', 'DATE', 'POPULARITY', 'STYLE', 'TRENDING']),
          ),
          subset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebfontListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
