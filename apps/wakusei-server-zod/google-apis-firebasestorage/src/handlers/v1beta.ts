import { os } from '@orpc/server'
import * as z from 'zod'
import { BucketSchema, EmptySchema, ListBucketsResponseSchema } from '../components'

export const postV1betaBucketAddFirebase = os
  .route({
    method: 'POST',
    path: '/v1beta/{bucket}:addFirebase',
    tags: ['projects'],
    description: 'Links a Google Cloud Storage bucket to a Firebase project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      bucket: z.string(),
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
  .output(BucketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1betaBucketRemoveFirebase = os
  .route({
    method: 'POST',
    path: '/v1beta/{bucket}:removeFirebase',
    tags: ['projects'],
    description: 'Unlinks a linked Google Cloud Storage bucket from a Firebase project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      bucket: z.string(),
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
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaName = os
  .route({
    method: 'GET',
    path: '/v1beta/{name}',
    tags: ['projects'],
    description: 'Gets a single linked storage bucket.',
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
  .output(BucketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1betaParentBuckets = os
  .route({
    method: 'GET',
    path: '/v1beta/{parent}/buckets',
    tags: ['projects'],
    description: 'Lists the linked storage buckets for a project.',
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
  .output(ListBucketsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
