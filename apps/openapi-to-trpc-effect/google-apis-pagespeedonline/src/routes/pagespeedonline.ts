import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PagespeedApiPagespeedResponseV5Schema } from '../components'

const t = initTRPC.create()

export const pagespeedonlineRouter = t.router({
  getPagespeedonlineV5RunPagespeed: t.procedure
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
          url: Schema.String,
          captchaToken: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'CATEGORY_UNSPECIFIED',
                'ACCESSIBILITY',
                'BEST_PRACTICES',
                'PERFORMANCE',
                'PWA',
                'SEO',
              ]),
            ),
          ),
          locale: Schema.optionalKey(Schema.String),
          strategy: Schema.optionalKey(
            Schema.Literals(['STRATEGY_UNSPECIFIED', 'DESKTOP', 'MOBILE']),
          ),
          utm_campaign: Schema.optionalKey(Schema.String),
          utm_source: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagespeedApiPagespeedResponseV5Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
