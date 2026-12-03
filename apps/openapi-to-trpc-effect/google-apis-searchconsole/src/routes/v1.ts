import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InspectUrlIndexResponseSchema, RunMobileFriendlyTestResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1UrlInspectionIndexInspect: t.procedure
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
          inspectionUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. URL to inspect. Must be under the property specified in "site_url".',
            }),
          ),
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. "en-US", "or "de-CH". Default value is "en-US".',
            }),
          ),
          siteUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InspectUrlIndexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UrlTestingToolsMobileFriendlyTestRun: t.procedure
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
          requestScreenshot: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not screenshot is requested. Default is false.',
            }),
          ),
          url: Schema.optionalKey(Schema.String.annotate({ description: 'URL for inspection.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RunMobileFriendlyTestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
