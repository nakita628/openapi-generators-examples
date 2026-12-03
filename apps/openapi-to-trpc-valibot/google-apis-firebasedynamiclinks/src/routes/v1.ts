import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          appInstallationTime: v.pipe(
            v.string(),
            v.description(
              'App installation epoch time (https://en.wikipedia.org/wiki/Unix_time). This is a client signal for a more accurate weak match.',
            ),
          ),
          bundleId: v.pipe(v.string(), v.description('APP bundle ID.')),
          device: v.pipe(DeviceInfoSchema, v.description('Device information.')),
          iosVersion: v.pipe(
            v.string(),
            v.description('iOS version, ie: 9.3.5. Consider adding "build".'),
          ),
          retrievalMethod: v.pipe(
            v.picklist([
              'UNKNOWN_PAYLOAD_RETRIEVAL_METHOD',
              'IMPLICIT_WEAK_MATCH',
              'EXPLICIT_WEAK_MATCH',
              'EXPLICIT_STRONG_AFTER_WEAK_MATCH',
            ]),
            v.description(
              'App post install attribution retrieval information. Disambiguates mechanism (iSDK or developer invoked) to retrieve payload from clicked link.',
            ),
          ),
          sdkVersion: v.pipe(
            v.string(),
            v.description('Google SDK version. Version takes the form "$major.$minor.$patch"'),
          ),
          uniqueMatchLinkToCheck: v.pipe(
            v.string(),
            v.description(
              'Possible unique matched link that server need to check before performing fingerprint match. If passed link is short server need to expand the link. If link is long server need to vslidate the link.',
            ),
          ),
          visualStyle: v.pipe(
            v.picklist(['UNKNOWN_VISUAL_STYLE', 'DEFAULT_STYLE', 'CUSTOM_STYLE']),
            v.description(
              'Strong match page information. Disambiguates between default UI and custom page to present when strong match succeeds/fails to find cookie.',
            ),
          ),
        }),
      ),
    )
    .output(GetIosPostInstallAttributionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ManagedShortLinksCreate: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          dynamicLinkInfo: v.pipe(
            DynamicLinkInfoSchema,
            v.description(
              'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
            ),
          ),
          longDynamicLink: v.pipe(
            v.string(),
            v.description(
              'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              "Link name to associate with the link. It's used for marketer to identify manually-created links in the Firebase console (https://console.firebase.google.com/). Links must be named to be tracked.",
            ),
          ),
          sdkVersion: v.pipe(
            v.string(),
            v.description('Google SDK version. Version takes the form "$major.$minor.$patch"'),
          ),
          suffix: v.pipe(SuffixSchema, v.description('Short Dynamic Link suffix. Optional.')),
        }),
      ),
    )
    .output(CreateManagedShortLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReopenAttribution: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          bundleId: v.pipe(v.string(), v.description('APP bundle ID.')),
          requestedLink: v.pipe(
            v.string(),
            v.description(
              'FDL link to be verified from an app universal link open. The FDL link can be one of: 1) short FDL. e.g. .page.link/, or 2) long FDL. e.g. .page.link/?{query params}, or 3) Invite FDL. e.g. .page.link/i/',
            ),
          ),
          sdkVersion: v.pipe(
            v.string(),
            v.description('Google SDK version. Version takes the form "$major.$minor.$patch"'),
          ),
        }),
      ),
    )
    .output(GetIosReopenAttributionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShortLinks: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          dynamicLinkInfo: v.pipe(
            DynamicLinkInfoSchema,
            v.description(
              'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
            ),
          ),
          longDynamicLink: v.pipe(
            v.string(),
            v.description(
              'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
            ),
          ),
          sdkVersion: v.pipe(
            v.string(),
            v.description('Google SDK version. Version takes the form "$major.$minor.$patch"'),
          ),
          suffix: v.pipe(SuffixSchema, v.description('Short Dynamic Link suffix. Optional.')),
        }),
      ),
    )
    .output(CreateShortDynamicLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DynamicLinkLinkStats: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dynamicLink: v.string(),
        durationDays: v.optional(v.string()),
        sdkVersion: v.optional(v.string()),
      }),
    )
    .output(DynamicLinkStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
