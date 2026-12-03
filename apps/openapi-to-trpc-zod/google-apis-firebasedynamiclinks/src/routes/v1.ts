import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        appInstallationTime: z
          .string()
          .meta({
            description:
              'App installation epoch time (https://en.wikipedia.org/wiki/Unix_time). This is a client signal for a more accurate weak match.',
          })
          .exactOptional(),
        bundleId: z.string().meta({ description: 'APP bundle ID.' }).exactOptional(),
        device: DeviceInfoSchema.meta({ description: 'Device information.' }).exactOptional(),
        iosVersion: z
          .string()
          .meta({ description: 'iOS version, ie: 9.3.5. Consider adding "build".' })
          .exactOptional(),
        retrievalMethod: z
          .enum([
            'UNKNOWN_PAYLOAD_RETRIEVAL_METHOD',
            'IMPLICIT_WEAK_MATCH',
            'EXPLICIT_WEAK_MATCH',
            'EXPLICIT_STRONG_AFTER_WEAK_MATCH',
          ])
          .meta({
            description:
              'App post install attribution retrieval information. Disambiguates mechanism (iSDK or developer invoked) to retrieve payload from clicked link.',
          })
          .exactOptional(),
        sdkVersion: z
          .string()
          .meta({
            description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
          })
          .exactOptional(),
        uniqueMatchLinkToCheck: z
          .string()
          .meta({
            description:
              'Possible unique matched link that server need to check before performing fingerprint match. If passed link is short server need to expand the link. If link is long server need to vslidate the link.',
          })
          .exactOptional(),
        visualStyle: z
          .enum(['UNKNOWN_VISUAL_STYLE', 'DEFAULT_STYLE', 'CUSTOM_STYLE'])
          .meta({
            description:
              'Strong match page information. Disambiguates between default UI and custom page to present when strong match succeeds/fails to find cookie.',
          })
          .exactOptional(),
      }),
    )
    .output(GetIosPostInstallAttributionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ManagedShortLinksCreate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dynamicLinkInfo: DynamicLinkInfoSchema.meta({
          description:
            'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
        }).exactOptional(),
        longDynamicLink: z
          .string()
          .meta({
            description:
              'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "Link name to associate with the link. It's used for marketer to identify manually-created links in the Firebase console (https://console.firebase.google.com/). Links must be named to be tracked.",
          })
          .exactOptional(),
        sdkVersion: z
          .string()
          .meta({
            description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
          })
          .exactOptional(),
        suffix: SuffixSchema.meta({
          description: 'Short Dynamic Link suffix. Optional.',
        }).exactOptional(),
      }),
    )
    .output(CreateManagedShortLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReopenAttribution: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        bundleId: z.string().meta({ description: 'APP bundle ID.' }).exactOptional(),
        requestedLink: z
          .string()
          .meta({
            description:
              'FDL link to be verified from an app universal link open. The FDL link can be one of: 1) short FDL. e.g. .page.link/, or 2) long FDL. e.g. .page.link/?{query params}, or 3) Invite FDL. e.g. .page.link/i/',
          })
          .exactOptional(),
        sdkVersion: z
          .string()
          .meta({
            description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
          })
          .exactOptional(),
      }),
    )
    .output(GetIosReopenAttributionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShortLinks: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dynamicLinkInfo: DynamicLinkInfoSchema.meta({
          description:
            'Information about the Dynamic Link to be shortened. [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
        }).exactOptional(),
        longDynamicLink: z
          .string()
          .meta({
            description:
              'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
          })
          .exactOptional(),
        sdkVersion: z
          .string()
          .meta({
            description: 'Google SDK version. Version takes the form "$major.$minor.$patch"',
          })
          .exactOptional(),
        suffix: SuffixSchema.meta({
          description: 'Short Dynamic Link suffix. Optional.',
        }).exactOptional(),
      }),
    )
    .output(CreateShortDynamicLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DynamicLinkLinkStats: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dynamicLink: z.string(),
        durationDays: z.string().exactOptional(),
        sdkVersion: z.string().exactOptional(),
      }),
    )
    .output(DynamicLinkStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
