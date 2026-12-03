import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const postV1InstallAttribution = os
  .route({
    method: 'POST',
    path: '/v1/installAttribution',
    tags: ['v1'],
    description: 'Get iOS strong/weak-match info for post-install attribution.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'appInstallationTime?': type('string').describe(
        'App installation epoch time (https://en.wikipedia.org/wiki/Unix_time). This is a client signal for a more accurate weak match.',
      ),
      'bundleId?': type('string').describe('APP bundle ID.'),
      'device?': DeviceInfoSchema,
      'iosVersion?': type('string').describe('iOS version, ie: 9.3.5. Consider adding "build".'),
      'retrievalMethod?': type(
        "'UNKNOWN_PAYLOAD_RETRIEVAL_METHOD' | 'IMPLICIT_WEAK_MATCH' | 'EXPLICIT_WEAK_MATCH' | 'EXPLICIT_STRONG_AFTER_WEAK_MATCH'",
      ).describe(
        'App post install attribution retrieval information. Disambiguates mechanism (iSDK or developer invoked) to retrieve payload from clicked link.',
      ),
      'sdkVersion?': type('string').describe(
        'Google SDK version. Version takes the form "$major.$minor.$patch"',
      ),
      'uniqueMatchLinkToCheck?': type('string').describe(
        'Possible unique matched link that server need to check before performing fingerprint match. If passed link is short server need to expand the link. If link is long server need to vslidate the link.',
      ),
      'visualStyle?': type("'UNKNOWN_VISUAL_STYLE' | 'DEFAULT_STYLE' | 'CUSTOM_STYLE'").describe(
        'Strong match page information. Disambiguates between default UI and custom page to present when strong match succeeds/fails to find cookie.',
      ),
    }),
  )
  .output(GetIosPostInstallAttributionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ManagedShortLinksCreate = os
  .route({
    method: 'POST',
    path: '/v1/managedShortLinks:create',
    tags: ['managedShortLinks'],
    description:
      "Creates a managed short Dynamic Link given either a valid long Dynamic Link or details such as Dynamic Link domain, Android and iOS app information. The created short Dynamic Link will not expire. This differs from CreateShortDynamicLink in the following ways: - The request will also contain a name for the link (non unique name for the front end). - The response must be authenticated with an auth token (generated with the admin service account). - The link will appear in the FDL list of links in the console front end. The Dynamic Link domain in the request must be owned by requester's Firebase project.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'dynamicLinkInfo?': DynamicLinkInfoSchema,
      'longDynamicLink?': type('string').describe(
        'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
      ),
      'name?': type('string').describe(
        "Link name to associate with the link. It's used for marketer to identify manually-created links in the Firebase console (https://console.firebase.google.com/). Links must be named to be tracked.",
      ),
      'sdkVersion?': type('string').describe(
        'Google SDK version. Version takes the form "$major.$minor.$patch"',
      ),
      'suffix?': SuffixSchema,
    }),
  )
  .output(CreateManagedShortLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ReopenAttribution = os
  .route({
    method: 'POST',
    path: '/v1/reopenAttribution',
    tags: ['v1'],
    description: 'Get iOS reopen attribution for app universal link open deeplinking.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'bundleId?': type('string').describe('APP bundle ID.'),
      'requestedLink?': type('string').describe(
        'FDL link to be verified from an app universal link open. The FDL link can be one of: 1) short FDL. e.g. .page.link/, or 2) long FDL. e.g. .page.link/?{query params}, or 3) Invite FDL. e.g. .page.link/i/',
      ),
      'sdkVersion?': type('string').describe(
        'Google SDK version. Version takes the form "$major.$minor.$patch"',
      ),
    }),
  )
  .output(GetIosReopenAttributionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ShortLinks = os
  .route({
    method: 'POST',
    path: '/v1/shortLinks',
    tags: ['shortLinks'],
    description:
      "Creates a short Dynamic Link given either a valid long Dynamic Link or details such as Dynamic Link domain, Android and iOS app information. The created short Dynamic Link will not expire. Repeated calls with the same long Dynamic Link or Dynamic Link information will produce the same short Dynamic Link. The Dynamic Link domain in the request must be owned by requester's Firebase project.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'dynamicLinkInfo?': DynamicLinkInfoSchema,
      'longDynamicLink?': type('string').describe(
        'Full long Dynamic Link URL with desired query parameters specified. For example, "https://sample.app.goo.gl/?link=http://www.google.com&apn=com.sample", [Learn more](https://firebase.google.com/docs/reference/dynamic-links/link-shortener).',
      ),
      'sdkVersion?': type('string').describe(
        'Google SDK version. Version takes the form "$major.$minor.$patch"',
      ),
      'suffix?': SuffixSchema,
    }),
  )
  .output(CreateShortDynamicLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DynamicLinkLinkStats = os
  .route({
    method: 'GET',
    path: '/v1/{dynamicLink}/linkStats',
    tags: ['v1'],
    description:
      'Fetches analytics stats of a short Dynamic Link for a given duration. Metrics include number of clicks, redirects, installs, app first opens, and app reopens.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      dynamicLink: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'durationDays?': type('string'),
      'sdkVersion?': type('string'),
    }),
  )
  .output(DynamicLinkStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
