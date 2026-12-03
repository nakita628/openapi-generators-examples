import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postV1InstallAttribution: oc
    .route({
      method: 'POST',
      path: '/v1/installAttribution',
      tags: ['v1'],
      description: 'Get iOS strong/weak-match info for post-install attribution.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        device: DeviceInfoSchema.exactOptional(),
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
    .output(GetIosPostInstallAttributionResponseSchema),
  postV1ManagedShortLinksCreate: oc
    .route({
      method: 'POST',
      path: '/v1/managedShortLinks:create',
      tags: ['managedShortLinks'],
      description:
        "Creates a managed short Dynamic Link given either a valid long Dynamic Link or details such as Dynamic Link domain, Android and iOS app information. The created short Dynamic Link will not expire. This differs from CreateShortDynamicLink in the following ways: - The request will also contain a name for the link (non unique name for the front end). - The response must be authenticated with an auth token (generated with the admin service account). - The link will appear in the FDL list of links in the console front end. The Dynamic Link domain in the request must be owned by requester's Firebase project.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dynamicLinkInfo: DynamicLinkInfoSchema.exactOptional(),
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
        suffix: SuffixSchema.exactOptional(),
      }),
    )
    .output(CreateManagedShortLinkResponseSchema),
  postV1ReopenAttribution: oc
    .route({
      method: 'POST',
      path: '/v1/reopenAttribution',
      tags: ['v1'],
      description: 'Get iOS reopen attribution for app universal link open deeplinking.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
    .output(GetIosReopenAttributionResponseSchema),
  postV1ShortLinks: oc
    .route({
      method: 'POST',
      path: '/v1/shortLinks',
      tags: ['shortLinks'],
      description:
        "Creates a short Dynamic Link given either a valid long Dynamic Link or details such as Dynamic Link domain, Android and iOS app information. The created short Dynamic Link will not expire. Repeated calls with the same long Dynamic Link or Dynamic Link information will produce the same short Dynamic Link. The Dynamic Link domain in the request must be owned by requester's Firebase project.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dynamicLinkInfo: DynamicLinkInfoSchema.exactOptional(),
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
        suffix: SuffixSchema.exactOptional(),
      }),
    )
    .output(CreateShortDynamicLinkResponseSchema),
  getV1DynamicLinkLinkStats: oc
    .route({
      method: 'GET',
      path: '/v1/{dynamicLink}/linkStats',
      tags: ['v1'],
      description:
        'Fetches analytics stats of a short Dynamic Link for a given duration. Metrics include number of clicks, redirects, installs, app first opens, and app reopens.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        dynamicLink: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        durationDays: z.string().exactOptional(),
        sdkVersion: z.string().exactOptional(),
      }),
    )
    .output(DynamicLinkStatsSchema),
}
