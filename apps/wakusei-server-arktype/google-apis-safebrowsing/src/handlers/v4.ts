import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GoogleProtobufEmptySchema,
  GoogleSecuritySafebrowsingV4ClientInfoSchema,
  GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema,
  GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema,
  GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema,
  GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema,
  GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema,
  GoogleSecuritySafebrowsingV4ThreatEntrySchema,
  GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema,
  GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema,
  GoogleSecuritySafebrowsingV4ThreatInfoSchema,
} from '../components'

export const getV4EncodedFullHashesEncodedRequest = os
  .route({
    method: 'GET',
    path: '/v4/encodedFullHashes/{encodedRequest}',
    tags: ['encodedFullHashes'],
    successDescription: 'Successful response',
  })
  .input(
    type({
      encodedRequest: type('string'),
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
      'clientId?': type('string'),
      'clientVersion?': type('string'),
    }),
  )
  .output(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4EncodedUpdatesEncodedRequest = os
  .route({
    method: 'GET',
    path: '/v4/encodedUpdates/{encodedRequest}',
    tags: ['encodedUpdates'],
    successDescription: 'Successful response',
  })
  .input(
    type({
      encodedRequest: type('string'),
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
      'clientId?': type('string'),
      'clientVersion?': type('string'),
    }),
  )
  .output(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4FullHashesFind = os
  .route({
    method: 'POST',
    path: '/v4/fullHashes:find',
    tags: ['fullHashes'],
    description: 'Finds the full hashes that match the requested hash prefixes.',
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
      'apiClient?': GoogleSecuritySafebrowsingV4ClientInfoSchema,
      'client?': GoogleSecuritySafebrowsingV4ClientInfoSchema,
      'clientStates?': type('string[]').describe(
        "The current client states for each of the client's local threat lists.",
      ),
      'threatInfo?': GoogleSecuritySafebrowsingV4ThreatInfoSchema,
    }),
  )
  .output(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4ThreatHits = os
  .route({
    method: 'POST',
    path: '/v4/threatHits',
    tags: ['threatHits'],
    description:
      'Reports a Safe Browsing threat list hit to Google. Only projects with TRUSTED_REPORTER visibility can use this method.',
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
      'clientInfo?': GoogleSecuritySafebrowsingV4ClientInfoSchema,
      'entry?': GoogleSecuritySafebrowsingV4ThreatEntrySchema,
      'platformType?': type(
        "'PLATFORM_TYPE_UNSPECIFIED' | 'WINDOWS' | 'LINUX' | 'ANDROID' | 'OSX' | 'IOS' | 'ANY_PLATFORM' | 'ALL_PLATFORMS' | 'CHROME'",
      ).describe('The platform type reported.'),
      'resources?': type(GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema)
        .array()
        .describe('The resources related to the threat hit.'),
      'threatType?': type
        .enumerated(
          'THREAT_TYPE_UNSPECIFIED',
          'MALWARE',
          'SOCIAL_ENGINEERING',
          'UNWANTED_SOFTWARE',
          'POTENTIALLY_HARMFUL_APPLICATION',
          'SOCIAL_ENGINEERING_INTERNAL',
          'API_ABUSE',
          'MALICIOUS_BINARY',
          'CSD_WHITELIST',
          'CSD_DOWNLOAD_WHITELIST',
          'CLIENT_INCIDENT',
          'CLIENT_INCIDENT_WHITELIST',
          'APK_MALWARE_OFFLINE',
          'SUBRESOURCE_FILTER',
          'SUSPICIOUS',
          'TRICK_TO_BILL',
          'HIGH_CONFIDENCE_ALLOWLIST',
          'ACCURACY_TIPS',
        )
        .describe('The threat type reported.'),
      'userInfo?': GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema,
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4ThreatListUpdatesFetch = os
  .route({
    method: 'POST',
    path: '/v4/threatListUpdates:fetch',
    tags: ['threatListUpdates'],
    description:
      'Fetches the most recent threat list updates. A client can request updates for multiple lists at once.',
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
      'client?': GoogleSecuritySafebrowsingV4ClientInfoSchema,
      'listUpdateRequests?': type(
        GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema,
      )
        .array()
        .describe('The requested threat list updates.'),
    }),
  )
  .output(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4ThreatLists = os
  .route({
    method: 'GET',
    path: '/v4/threatLists',
    tags: ['threatLists'],
    description: 'Lists the Safe Browsing threat lists available for download.',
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
    }),
  )
  .output(GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4ThreatMatchesFind = os
  .route({
    method: 'POST',
    path: '/v4/threatMatches:find',
    tags: ['threatMatches'],
    description: 'Finds the threat entries that match the Safe Browsing lists.',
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
      'client?': GoogleSecuritySafebrowsingV4ClientInfoSchema,
      'threatInfo?': GoogleSecuritySafebrowsingV4ThreatInfoSchema,
    }),
  )
  .output(GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
