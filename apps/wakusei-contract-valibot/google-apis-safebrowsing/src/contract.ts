import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV4EncodedFullHashesEncodedRequest: oc
    .route({
      method: 'GET',
      path: '/v4/encodedFullHashes/{encodedRequest}',
      tags: ['encodedFullHashes'],
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        encodedRequest: v.string(),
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
        clientId: v.optional(v.string()),
        clientVersion: v.optional(v.string()),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema),
  getV4EncodedUpdatesEncodedRequest: oc
    .route({
      method: 'GET',
      path: '/v4/encodedUpdates/{encodedRequest}',
      tags: ['encodedUpdates'],
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        encodedRequest: v.string(),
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
        clientId: v.optional(v.string()),
        clientVersion: v.optional(v.string()),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema),
  postV4FullHashesFind: oc
    .route({
      method: 'POST',
      path: '/v4/fullHashes:find',
      tags: ['fullHashes'],
      description: 'Finds the full hashes that match the requested hash prefixes.',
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
        apiClient: v.optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
        client: v.optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
        clientStates: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description("The current client states for each of the client's local threat lists."),
          ),
        ),
        threatInfo: v.optional(GoogleSecuritySafebrowsingV4ThreatInfoSchema),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema),
  postV4ThreatHits: oc
    .route({
      method: 'POST',
      path: '/v4/threatHits',
      tags: ['threatHits'],
      description:
        'Reports a Safe Browsing threat list hit to Google. Only projects with TRUSTED_REPORTER visibility can use this method.',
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
        clientInfo: v.optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
        entry: v.optional(GoogleSecuritySafebrowsingV4ThreatEntrySchema),
        platformType: v.optional(
          v.pipe(
            v.picklist([
              'PLATFORM_TYPE_UNSPECIFIED',
              'WINDOWS',
              'LINUX',
              'ANDROID',
              'OSX',
              'IOS',
              'ANY_PLATFORM',
              'ALL_PLATFORMS',
              'CHROME',
            ]),
            v.description('The platform type reported.'),
          ),
        ),
        resources: v.optional(
          v.pipe(
            v.array(GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema),
            v.description('The resources related to the threat hit.'),
          ),
        ),
        threatType: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('The threat type reported.'),
          ),
        ),
        userInfo: v.optional(GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV4ThreatListUpdatesFetch: oc
    .route({
      method: 'POST',
      path: '/v4/threatListUpdates:fetch',
      tags: ['threatListUpdates'],
      description:
        'Fetches the most recent threat list updates. A client can request updates for multiple lists at once.',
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
        client: v.optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
        listUpdateRequests: v.optional(
          v.pipe(
            v.array(
              GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema,
            ),
            v.description('The requested threat list updates.'),
          ),
        ),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema),
  getV4ThreatLists: oc
    .route({
      method: 'GET',
      path: '/v4/threatLists',
      tags: ['threatLists'],
      description: 'Lists the Safe Browsing threat lists available for download.',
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
      }),
    )
    .output(GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema),
  postV4ThreatMatchesFind: oc
    .route({
      method: 'POST',
      path: '/v4/threatMatches:find',
      tags: ['threatMatches'],
      description: 'Finds the threat entries that match the Safe Browsing lists.',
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
        client: v.optional(GoogleSecuritySafebrowsingV4ClientInfoSchema),
        threatInfo: v.optional(GoogleSecuritySafebrowsingV4ThreatInfoSchema),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema),
}
