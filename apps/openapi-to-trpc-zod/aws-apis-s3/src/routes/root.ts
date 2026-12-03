import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  getBucketKeyUploadId: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        'max-parts': z.int().exactOptional(),
        'part-number-marker': z.int().exactOptional(),
        uploadId: z.string(),
        MaxParts: z.string().exactOptional(),
        PartNumberMarker: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeyUploadId: t.procedure
    .input(z.object({ Bucket: z.string(), Key: z.string().min(1), uploadId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketKeyUploadId: t.procedure
    .input(z.object({ Bucket: z.string(), Key: z.string().min(1), uploadId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyXAmzCopySource: t.procedure
    .input(z.object({ Bucket: z.string(), Key: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucket: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        delimiter: z.string().exactOptional(),
        'encoding-type': z
          .literal('url')
          .meta({
            description:
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
          })
          .exactOptional(),
        marker: z.string().exactOptional(),
        'max-keys': z.int().exactOptional(),
        prefix: z.string().exactOptional(),
        MaxKeys: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucket: t.procedure.input(z.object({ Bucket: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBucket: t.procedure.input(z.object({ Bucket: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headBucket: t.procedure.input(z.object({ Bucket: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBucketKeyUploads: t.procedure
    .input(z.object({ Bucket: z.string(), Key: z.string().min(1), uploads: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAnalyticsId: t.procedure
    .input(z.object({ Bucket: z.string(), id: z.string(), analytics: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketAnalyticsId: t.procedure
    .input(z.object({ Bucket: z.string(), id: z.string(), analytics: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketAnalyticsId: t.procedure
    .input(z.object({ Bucket: z.string(), id: z.string(), analytics: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketCors: t.procedure
    .input(z.object({ Bucket: z.string(), cors: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketCors: t.procedure
    .input(z.object({ Bucket: z.string(), cors: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketCors: t.procedure
    .input(z.object({ Bucket: z.string(), cors: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketEncryption: t.procedure
    .input(z.object({ Bucket: z.string(), encryption: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketEncryption: t.procedure
    .input(z.object({ Bucket: z.string(), encryption: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketEncryption: t.procedure
    .input(z.object({ Bucket: z.string(), encryption: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketIntelligentTieringId: t.procedure
    .input(z.object({ Bucket: z.string(), id: z.string(), 'intelligent-tiering': z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketIntelligentTieringId: t.procedure
    .input(z.object({ Bucket: z.string(), id: z.string(), 'intelligent-tiering': z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketIntelligentTieringId: t.procedure
    .input(z.object({ Bucket: z.string(), id: z.string(), 'intelligent-tiering': z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketInventoryId: t.procedure
    .input(z.object({ Bucket: z.string(), id: z.string(), inventory: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketInventoryId: t.procedure
    .input(z.object({ Bucket: z.string(), id: z.string(), inventory: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketInventoryId: t.procedure
    .input(z.object({ Bucket: z.string(), id: z.string(), inventory: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLifecycle: t.procedure
    .input(z.object({ Bucket: z.string(), lifecycle: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketLifecycle: t.procedure
    .input(z.object({ Bucket: z.string(), lifecycle: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketLifecycle: t.procedure
    .input(z.object({ Bucket: z.string(), lifecycle: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketMetricsId: t.procedure
    .input(z.object({ Bucket: z.string(), id: z.string(), metrics: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketMetricsId: t.procedure
    .input(z.object({ Bucket: z.string(), id: z.string(), metrics: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketMetricsId: t.procedure
    .input(z.object({ Bucket: z.string(), id: z.string(), metrics: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketOwnershipControls: t.procedure
    .input(z.object({ Bucket: z.string(), ownershipControls: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketOwnershipControls: t.procedure
    .input(z.object({ Bucket: z.string(), ownershipControls: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketOwnershipControls: t.procedure
    .input(z.object({ Bucket: z.string(), ownershipControls: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketPolicy: t.procedure
    .input(z.object({ Bucket: z.string(), policy: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketPolicy: t.procedure
    .input(z.object({ Bucket: z.string(), policy: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketPolicy: t.procedure
    .input(z.object({ Bucket: z.string(), policy: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketReplication: t.procedure
    .input(z.object({ Bucket: z.string(), replication: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketReplication: t.procedure
    .input(z.object({ Bucket: z.string(), replication: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketReplication: t.procedure
    .input(z.object({ Bucket: z.string(), replication: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketTagging: t.procedure
    .input(z.object({ Bucket: z.string(), tagging: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketTagging: t.procedure
    .input(z.object({ Bucket: z.string(), tagging: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketTagging: t.procedure
    .input(z.object({ Bucket: z.string(), tagging: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketWebsite: t.procedure
    .input(z.object({ Bucket: z.string(), website: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketWebsite: t.procedure
    .input(z.object({ Bucket: z.string(), website: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketWebsite: t.procedure
    .input(z.object({ Bucket: z.string(), website: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKey: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        'response-cache-control': z.string().exactOptional(),
        'response-content-disposition': z.string().exactOptional(),
        'response-content-encoding': z.string().exactOptional(),
        'response-content-language': z.string().exactOptional(),
        'response-content-type': z.string().exactOptional(),
        'response-expires': z.iso.datetime({ offset: true }).exactOptional(),
        versionId: z.string().exactOptional(),
        partNumber: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKey: t.procedure
    .input(z.object({ Bucket: z.string(), Key: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketKey: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headBucketKey: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
        partNumber: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyTagging: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
        tagging: z.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyTagging: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
        tagging: z.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketKeyTagging: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
        tagging: z.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketDelete: t.procedure
    .input(z.object({ Bucket: z.string(), delete: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketPublicAccessBlock: t.procedure
    .input(z.object({ Bucket: z.string(), publicAccessBlock: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketPublicAccessBlock: t.procedure
    .input(z.object({ Bucket: z.string(), publicAccessBlock: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketPublicAccessBlock: t.procedure
    .input(z.object({ Bucket: z.string(), publicAccessBlock: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAccelerate: t.procedure
    .input(z.object({ Bucket: z.string(), accelerate: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketAccelerate: t.procedure
    .input(z.object({ Bucket: z.string(), accelerate: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAcl: t.procedure
    .input(z.object({ Bucket: z.string(), acl: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketAcl: t.procedure
    .input(z.object({ Bucket: z.string(), acl: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLifecycleDeprecated: t.procedure
    .input(z.object({ Bucket: z.string(), lifecycle: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketLifecycleDeprecated: t.procedure
    .input(z.object({ Bucket: z.string(), lifecycle: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLocation: t.procedure
    .input(z.object({ Bucket: z.string(), location: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLogging: t.procedure
    .input(z.object({ Bucket: z.string(), logging: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketLogging: t.procedure
    .input(z.object({ Bucket: z.string(), logging: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketNotification: t.procedure
    .input(z.object({ Bucket: z.string(), notification: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketNotification: t.procedure
    .input(z.object({ Bucket: z.string(), notification: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketNotificationDeprecated: t.procedure
    .input(z.object({ Bucket: z.string(), notification: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketNotificationDeprecated: t.procedure
    .input(z.object({ Bucket: z.string(), notification: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketPolicyStatus: t.procedure
    .input(z.object({ Bucket: z.string(), policyStatus: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketRequestPayment: t.procedure
    .input(z.object({ Bucket: z.string(), requestPayment: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketRequestPayment: t.procedure
    .input(z.object({ Bucket: z.string(), requestPayment: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketVersioning: t.procedure
    .input(z.object({ Bucket: z.string(), versioning: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketVersioning: t.procedure
    .input(z.object({ Bucket: z.string(), versioning: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyAcl: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
        acl: z.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyAcl: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
        acl: z.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyAttributesXAmzObjectAttributes: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
        attributes: z.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyLegalHold: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
        'legal-hold': z.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyLegalHold: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
        'legal-hold': z.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketObjectLock: t.procedure
    .input(z.object({ Bucket: z.string(), 'object-lock': z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketObjectLock: t.procedure
    .input(z.object({ Bucket: z.string(), 'object-lock': z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyRetention: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
        retention: z.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyRetention: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
        retention: z.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyTorrent: t.procedure
    .input(z.object({ Bucket: z.string(), Key: z.string().min(1), torrent: z.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAnalytics: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        'continuation-token': z.string().exactOptional(),
        analytics: z.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketIntelligentTiering: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        'continuation-token': z.string().exactOptional(),
        'intelligent-tiering': z.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketInventory: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        'continuation-token': z.string().exactOptional(),
        inventory: z.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketMetrics: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        'continuation-token': z.string().exactOptional(),
        metrics: z.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBucketUploads: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        delimiter: z.string().exactOptional(),
        'encoding-type': z
          .literal('url')
          .meta({
            description:
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
          })
          .exactOptional(),
        'key-marker': z.string().exactOptional(),
        'max-uploads': z.int().exactOptional(),
        prefix: z.string().exactOptional(),
        'upload-id-marker': z.string().exactOptional(),
        MaxUploads: z.string().exactOptional(),
        KeyMarker: z.string().exactOptional(),
        UploadIdMarker: z.string().exactOptional(),
        uploads: z.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketVersions: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        delimiter: z.string().exactOptional(),
        'encoding-type': z
          .literal('url')
          .meta({
            description:
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
          })
          .exactOptional(),
        'key-marker': z.string().exactOptional(),
        'max-keys': z.int().exactOptional(),
        prefix: z.string().exactOptional(),
        'version-id-marker': z.string().exactOptional(),
        MaxKeys: z.string().exactOptional(),
        KeyMarker: z.string().exactOptional(),
        VersionIdMarker: z.string().exactOptional(),
        versions: z.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketListType2: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        delimiter: z.string().exactOptional(),
        'encoding-type': z
          .literal('url')
          .meta({
            description:
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
          })
          .exactOptional(),
        'max-keys': z.int().exactOptional(),
        prefix: z.string().exactOptional(),
        'continuation-token': z.string().exactOptional(),
        'fetch-owner': z.boolean().exactOptional(),
        'start-after': z.string().exactOptional(),
        MaxKeys: z.string().exactOptional(),
        ContinuationToken: z.string().exactOptional(),
        'list-type': z.literal('2'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeyRestore: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        versionId: z.string().exactOptional(),
        restore: z.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeySelectSelectType2: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        select: z.literal(true),
        'select-type': z.literal('2'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyPartNumberUploadId: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        partNumber: z.int(),
        uploadId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyXAmzCopySourcePartNumberUploadId: t.procedure
    .input(
      z.object({
        Bucket: z.string(),
        Key: z.string().min(1),
        partNumber: z.int(),
        uploadId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
