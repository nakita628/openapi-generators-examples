import { os } from '@orpc/server'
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

export const getV4EncodedFullHashesEncodedRequest = os
  .route({
    method: 'GET',
    path: '/v4/encodedFullHashes/{encodedRequest}',
    tags: ['encodedFullHashes'],
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      encodedRequest: z.string(),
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
      clientId: z.string().exactOptional(),
      clientVersion: z.string().exactOptional(),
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
    z.object({
      encodedRequest: z.string(),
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
      clientId: z.string().exactOptional(),
      clientVersion: z.string().exactOptional(),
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
      apiClient: GoogleSecuritySafebrowsingV4ClientInfoSchema.exactOptional(),
      client: GoogleSecuritySafebrowsingV4ClientInfoSchema.exactOptional(),
      clientStates: z
        .array(z.string())
        .meta({
          description: "The current client states for each of the client's local threat lists.",
        })
        .exactOptional(),
      threatInfo: GoogleSecuritySafebrowsingV4ThreatInfoSchema.exactOptional(),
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
      clientInfo: GoogleSecuritySafebrowsingV4ClientInfoSchema.exactOptional(),
      entry: GoogleSecuritySafebrowsingV4ThreatEntrySchema.exactOptional(),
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
      userInfo: GoogleSecuritySafebrowsingV4ThreatHitUserInfoSchema.exactOptional(),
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
      client: GoogleSecuritySafebrowsingV4ClientInfoSchema.exactOptional(),
      listUpdateRequests: z
        .array(GoogleSecuritySafebrowsingV4FetchThreatListUpdatesRequestListUpdateRequestSchema)
        .meta({ description: 'The requested threat list updates.' })
        .exactOptional(),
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
      client: GoogleSecuritySafebrowsingV4ClientInfoSchema.exactOptional(),
      threatInfo: GoogleSecuritySafebrowsingV4ThreatInfoSchema.exactOptional(),
    }),
  )
  .output(GoogleSecuritySafebrowsingV4FindThreatMatchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
