import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
          encodedRequest: Schema.String,
          clientId: Schema.optionalKey(Schema.String),
          clientVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EncodedUpdatesEncodedRequest: t.procedure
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
          encodedRequest: Schema.String,
          clientId: Schema.optionalKey(Schema.String),
          clientVersion: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4FullHashesFind: t.procedure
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
          apiClient: Schema.optionalKey(
            GoogleSecuritySafebrowsingV4ClientInfoSchema.annotate({
              description:
                "Client metadata associated with callers of higher-level APIs built on top of the client's implementation.",
            }),
          ),
          client: Schema.optionalKey(
            GoogleSecuritySafebrowsingV4ClientInfoSchema.annotate({
              description: 'The client metadata.',
            }),
          ),
          clientStates: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "The current client states for each of the client's local threat lists.",
            }),
          ),
          threatInfo: Schema.optionalKey(
            GoogleSecuritySafebrowsingV4ThreatInfoSchema.annotate({
              description: 'The lists and hashes to be checked.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ThreatHits: t.procedure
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
          clientInfo: Schema.optionalKey(
            GoogleSecuritySafebrowsingV4ClientInfoSchema.annotate({
              description: 'Client-reported identification.',
            }),
          ),
          entry: Schema.optionalKey(
            GoogleSecuritySafebrowsingV4ThreatEntrySchema.annotate({
              description:
                'The threat entry responsible for the hit. Full hash should be reported for hash-based hits.',
            }),
          ),
          platformType: Schema.optionalKey(
            Schema.Literals([
              'PLATFORM_TYPE_UNSPECIFIED',
              'WINDOWS',
              'LINUX',
              'ANDROID',
              'OSX',
              'IOS',
              'ANY_PLATFORM',
              'ALL_PLATFORMS',
              'CHROME',
            ]).annotate({ description: 'The platform type reported.' }),
          ),
          resources: Schema.optionalKey(
            Schema.Array(GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema).annotate({
              description: 'The resources related to the threat hit.',
            }),
          ),
          threatType: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The threat type reported.' }),
          ),
          userInfo: Schema.optionalKey(
            GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema.annotate({
              description: 'Details about the user that encountered the threat.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleProtobufEmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ThreatListUpdatesFetch: t.procedure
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
          client: Schema.optionalKey(
            GoogleSecuritySafebrowsingV4ClientInfoSchema.annotate({
              description: 'The client metadata.',
            }),
          ),
          listUpdateRequests: Schema.optionalKey(
            Schema.Array(
              GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema,
            ).annotate({ description: 'The requested threat list updates.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ThreatLists: t.procedure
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ThreatMatchesFind: t.procedure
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
          client: Schema.optionalKey(
            GoogleSecuritySafebrowsingV4ClientInfoSchema.annotate({
              description: 'The client metadata.',
            }),
          ),
          threatInfo: Schema.optionalKey(
            GoogleSecuritySafebrowsingV4ThreatInfoSchema.annotate({
              description: 'The lists and entries to be checked for matches.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
