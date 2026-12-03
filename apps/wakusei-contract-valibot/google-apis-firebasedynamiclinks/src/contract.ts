import { oc } from '@orpc/contract'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        appInstallationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'App installation epoch time (https://en.wikipedia.org/wiki/Unix_time). This is a client signal for a more accurate weak match.',
            ),
          ),
        ),
        bundleId: v.optional(v.pipe(v.string(), v.description('APP bundle ID.'))),
        device: v.optional(DeviceInfoSchema),
        iosVersion: v.optional(
          v.pipe(v.string(), v.description('iOS version, ie: 9.3.5. Consider adding "build".')),
        ),
        retrievalMethod: v.optional(
          v.pipe(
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
        ),
        sdkVersion: v.optional(
          v.pipe(
            v.string(),
            v.description('Google SDK version. Version takes the form "$major.$minor.$patch"'),
          ),
        ),
        uniqueMatchLinkToCheck: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Possible unique matched link that server need to check before performing fingerprint match. If passed link is short server need to expand the link. If link is long server need to vslidate the link.',
            ),
          ),
        ),
        visualStyle: v.optional(
          v.pipe(
            v.picklist(['UNKNOWN_VISUAL_STYLE', 'DEFAULT_STYLE', 'CUSTOM_STYLE']),
            v.description(
              'Strong match page information. Disambiguates between default UI and custom page to present when strong match succeeds/fails to find cookie.',
            ),
          ),
        ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dynamicLinkInfo: v.optional(DynamicLinkInfoSchema),
        longDynamicLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Link name to associate with the link. It's used for marketer to identify manually-created links in the Firebase console (https://console.firebase.google.com/). Links must be named to be tracked.",
            ),
          ),
        ),
        sdkVersion: v.optional(
          v.pipe(
            v.string(),
            v.description('Google SDK version. Version takes the form "$major.$minor.$patch"'),
          ),
        ),
        suffix: v.optional(SuffixSchema),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        bundleId: v.optional(v.pipe(v.string(), v.description('APP bundle ID.'))),
        requestedLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'FDL link to be verified from an app universal link open. The FDL link can be one of: 1) short FDL. e.g. .page.link/, or 2) long FDL. e.g. .page.link/?{query params}, or 3) Invite FDL. e.g. .page.link/i/',
            ),
          ),
        ),
        sdkVersion: v.optional(
          v.pipe(
            v.string(),
            v.description('Google SDK version. Version takes the form "$major.$minor.$patch"'),
          ),
        ),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        dynamicLinkInfo: v.optional(DynamicLinkInfoSchema),
        longDynamicLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
            ),
          ),
        ),
        sdkVersion: v.optional(
          v.pipe(
            v.string(),
            v.description('Google SDK version. Version takes the form "$major.$minor.$patch"'),
          ),
        ),
        suffix: v.optional(SuffixSchema),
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
      v.object({
        dynamicLink: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        durationDays: v.optional(v.string()),
        sdkVersion: v.optional(v.string()),
      }),
    )
    .output(DynamicLinkStatsSchema),
}
