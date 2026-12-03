import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema,
  GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema,
  GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema,
} from '../components'

export const getV1NameProtectedResourcesSummary = os
  .route({
    method: 'GET',
    path: '/v1/{name}/protectedResourcesSummary',
    tags: ['projects'],
    description:
      'Returns aggregate information about the resources protected by the given Cloud KMS CryptoKey. Only resources within the same Cloud organization as the key will be returned. The project that holds the key must be part of an organization in order for this call to succeed.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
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
  .output(GoogleCloudKmsInventoryV1ProtectedResourcesSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentCryptoKeys = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/cryptoKeys',
    tags: ['projects'],
    description:
      'Returns cryptographic keys managed by Cloud KMS in a given Cloud project. Note that this data is sourced from snapshots, meaning it may not completely reflect the actual state of key metadata at call time.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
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
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudKmsInventoryV1ListCryptoKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ScopeProtectedResourcesSearch = os
  .route({
    method: 'GET',
    path: '/v1/{scope}/protectedResources:search',
    tags: ['organizations'],
    description:
      'Returns metadata about the resources protected by the given Cloud KMS CryptoKey in the given Cloud organization.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      scope: z.string(),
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
      cryptoKey: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(GoogleCloudKmsInventoryV1SearchProtectedResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
