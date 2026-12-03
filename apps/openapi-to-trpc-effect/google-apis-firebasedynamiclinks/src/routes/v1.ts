import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateManagedShortLinkResponseSchema,
  CreateShortDynamicLinkResponseSchema,
  DeviceInfoSchema,
  DynamicLinkInfoSchema,
  DynamicLinkStatsSchema,
  GetIosPostInstallAttributionResponseSchema,
  GetIosReopenAttributionResponseSchema,
  SuffixSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1InstallAttribution: t.procedure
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
          appInstallationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'App installation epoch time (https://en.wikipedia.org/wiki/Unix_time). This is a client signal for a more accurate weak match.',
            }),
          ),
          bundleId: Schema.optionalKey(Schema.String.annotate({ description: 'APP bundle ID.' })),
          device: Schema.optionalKey(
            DeviceInfoSchema.annotate({ description: 'Device information.' }),
          ),
          iosVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'iOS version, ie: 9.3.5. Consider adding "build".',
            }),
          ),
          retrievalMethod: Schema.optionalKey(
            Schema.Literals([
              'UNKNOWN_PAYLOAD_RETRIEVAL_METHOD',
              'IMPLICIT_WEAK_MATCH',
              'EXPLICIT_WEAK_MATCH',
              'EXPLICIT_STRONG_AFTER_WEAK_MATCH',
            ]).annotate({
              description:
                'App post install attribution retrieval information. Disambiguates mechanism (iSDK or developer invoked) to retrieve payload from clicked link.',
            }),
          ),
          sdkVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
            }),
          ),
          uniqueMatchLinkToCheck: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Possible unique matched link that server need to check before performing fingerprint match. If passed link is short server need to expand the link. If link is long server need to vslidate the link.',
            }),
          ),
          visualStyle: Schema.optionalKey(
            Schema.Literals(['UNKNOWN_VISUAL_STYLE', 'DEFAULT_STYLE', 'CUSTOM_STYLE']).annotate({
              description:
                'Strong match page information. Disambiguates between default UI and custom page to present when strong match succeeds/fails to find cookie.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetIosPostInstallAttributionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ManagedShortLinksCreate: t.procedure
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
          dynamicLinkInfo: Schema.optionalKey(
            DynamicLinkInfoSchema.annotate({
              description:
                'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
            }),
          ),
          longDynamicLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Link name to associate with the link. It's used for marketer to identify manually-created links in the Firebase console (https://console.firebase.google.com/). Links must be named to be tracked.",
            }),
          ),
          sdkVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
            }),
          ),
          suffix: Schema.optionalKey(
            SuffixSchema.annotate({ description: 'Short Dynamic Link suffix. Optional.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateManagedShortLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReopenAttribution: t.procedure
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
          bundleId: Schema.optionalKey(Schema.String.annotate({ description: 'APP bundle ID.' })),
          requestedLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'FDL link to be verified from an app universal link open. The FDL link can be one of: 1) short FDL. e.g. .page.link/, or 2) long FDL. e.g. .page.link/?{query params}, or 3) Invite FDL. e.g. .page.link/i/',
            }),
          ),
          sdkVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetIosReopenAttributionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShortLinks: t.procedure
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
          dynamicLinkInfo: Schema.optionalKey(
            DynamicLinkInfoSchema.annotate({
              description:
                'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
            }),
          ),
          longDynamicLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
            }),
          ),
          sdkVersion: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
            }),
          ),
          suffix: Schema.optionalKey(
            SuffixSchema.annotate({ description: 'Short Dynamic Link suffix. Optional.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateShortDynamicLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DynamicLinkLinkStats: t.procedure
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
          dynamicLink: Schema.String,
          durationDays: Schema.optionalKey(Schema.String),
          sdkVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicLinkStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
