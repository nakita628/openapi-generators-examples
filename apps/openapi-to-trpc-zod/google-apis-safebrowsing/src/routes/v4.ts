import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        encodedRequest: z.string(),
        clientId: z.string().exactOptional(),
        clientVersion: z.string().exactOptional(),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4EncodedUpdatesEncodedRequest: t.procedure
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
        encodedRequest: z.string(),
        clientId: z.string().exactOptional(),
        clientVersion: z.string().exactOptional(),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4FullHashesFind: t.procedure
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
        apiClient: GoogleSecuritySafebrowsingV4ClientInfoSchema.meta({
          description:
            "Client metadata associated with callers of higher-level APIs built on top of the client's implementation.",
        }).exactOptional(),
        client: GoogleSecuritySafebrowsingV4ClientInfoSchema.meta({
          description: 'The client metadata.',
        }).exactOptional(),
        clientStates: z
          .array(z.string())
          .meta({
            description: "The current client states for each of the client's local threat lists.",
          })
          .exactOptional(),
        threatInfo: GoogleSecuritySafebrowsingV4ThreatInfoSchema.meta({
          description: 'The lists and hashes to be checked.',
        }).exactOptional(),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FindFullHashesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ThreatHits: t.procedure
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
        clientInfo: GoogleSecuritySafebrowsingV4ClientInfoSchema.meta({
          description: 'Client-reported identification.',
        }).exactOptional(),
        entry: GoogleSecuritySafebrowsingV4ThreatEntrySchema.meta({
          description:
            'The threat entry responsible for the hit. Full hash should be reported for hash-based hits.',
        }).exactOptional(),
        platformType: z
          .enum([
            'PLATFORM_TYPE_UNSPECIFIED',
            'WINDOWS',
            'LINUX',
            'ANDROID',
            'OSX',
            'IOS',
            'ANY_PLATFORM',
            'ALL_PLATFORMS',
            'CHROME',
          ])
          .meta({ description: 'The platform type reported.' })
          .exactOptional(),
        resources: z
          .array(GoogleSecuritySafebrowsingV4ThreatHitThreatSourceSchema)
          .meta({ description: 'The resources related to the threat hit.' })
          .exactOptional(),
        threatType: z
          .enum([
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
          ])
          .meta({ description: 'The threat type reported.' })
          .exactOptional(),
        userInfo: GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema.meta({
          description: 'Details about the user that encountered the threat.',
        }).exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ThreatListUpdatesFetch: t.procedure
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
        client: GoogleSecuritySafebrowsingV4ClientInfoSchema.meta({
          description: 'The client metadata.',
        }).exactOptional(),
        listUpdateRequests: z
          .array(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema)
          .meta({ description: 'The requested threat list updates.' })
          .exactOptional(),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ThreatLists: t.procedure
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
      }),
    )
    .output(GoogleSecuritySafebrowsingV4ListThreatListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4ThreatMatchesFind: t.procedure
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
        client: GoogleSecuritySafebrowsingV4ClientInfoSchema.meta({
          description: 'The client metadata.',
        }).exactOptional(),
        threatInfo: GoogleSecuritySafebrowsingV4ThreatInfoSchema.meta({
          description: 'The lists and entries to be checked for matches.',
        }).exactOptional(),
      }),
    )
    .output(GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
