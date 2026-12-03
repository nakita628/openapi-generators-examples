import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  getV4EncodedFullHashesEncodedRequest: t.procedure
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
        encodedRequest: v.string(),
        clientId: v.optional(v.string()),
        clientVersion: v.optional(v.string()),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EncodedUpdatesEncodedRequest: t.procedure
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
        encodedRequest: v.string(),
        clientId: v.optional(v.string()),
        clientVersion: v.optional(v.string()),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4FullHashesFind: t.procedure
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
          apiClient: v.pipe(
            GoogleSecuritySafebrowsingV4ClientInfoSchema,
            v.description(
              "Client metadata associated with callers of higher-level APIs built on top of the client's implementation.",
            ),
          ),
          client: v.pipe(
            GoogleSecuritySafebrowsingV4ClientInfoSchema,
            v.description('The client metadata.'),
          ),
          clientStates: v.pipe(
            v.array(v.string()),
            v.description("The current client states for each of the client's local threat lists."),
          ),
          threatInfo: v.pipe(
            GoogleSecuritySafebrowsingV4ThreatInfoSchema,
            v.description('The lists and hashes to be checked.'),
          ),
        }),
      ),
    )
    .output(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ThreatHits: t.procedure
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
          clientInfo: v.pipe(
            GoogleSecuritySafebrowsingV4ClientInfoSchema,
            v.description('Client-reported identification.'),
          ),
          entry: v.pipe(
            GoogleSecuritySafebrowsingV4ThreatEntrySchema,
            v.description(
              'The threat entry responsible for the hit. Full hash should be reported for hash-based hits.',
            ),
          ),
          platformType: v.pipe(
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
          resources: v.pipe(
            v.array(GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema),
            v.description('The resources related to the threat hit.'),
          ),
          threatType: v.pipe(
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
          userInfo: v.pipe(
            GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema,
            v.description('Details about the user that encountered the threat.'),
          ),
        }),
      ),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ThreatListUpdatesFetch: t.procedure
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
          client: v.pipe(
            GoogleSecuritySafebrowsingV4ClientInfoSchema,
            v.description('The client metadata.'),
          ),
          listUpdateRequests: v.pipe(
            v.array(
              GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema,
            ),
            v.description('The requested threat list updates.'),
          ),
        }),
      ),
    )
    .output(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ThreatLists: t.procedure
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
        }),
      ),
    )
    .output(GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ThreatMatchesFind: t.procedure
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
          client: v.pipe(
            GoogleSecuritySafebrowsingV4ClientInfoSchema,
            v.description('The client metadata.'),
          ),
          threatInfo: v.pipe(
            GoogleSecuritySafebrowsingV4ThreatInfoSchema,
            v.description('The lists and entries to be checked for matches.'),
          ),
        }),
      ),
    )
    .output(GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
