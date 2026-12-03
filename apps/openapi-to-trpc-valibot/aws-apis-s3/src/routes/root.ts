import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  getBucketKeyUploadId: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        'max-parts': v.optional(v.pipe(v.number(), v.integer())),
        'part-number-marker': v.optional(v.pipe(v.number(), v.integer())),
        uploadId: v.string(),
        MaxParts: v.optional(v.string()),
        PartNumberMarker: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeyUploadId: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        uploadId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketKeyUploadId: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        uploadId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyXAmzCopySource: t.procedure
    .input(v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucket: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        delimiter: v.optional(v.string()),
        'encoding-type': v.optional(
          v.pipe(
            v.literal('url'),
            v.description(
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
            ),
          ),
        ),
        marker: v.optional(v.string()),
        'max-keys': v.optional(v.pipe(v.number(), v.integer())),
        prefix: v.optional(v.string()),
        MaxKeys: v.optional(v.string()),
        Marker: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucket: t.procedure.input(v.object({ Bucket: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBucket: t.procedure.input(v.object({ Bucket: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headBucket: t.procedure.input(v.object({ Bucket: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBucketKeyUploads: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        uploads: v.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAnalyticsId: t.procedure
    .input(v.object({ Bucket: v.string(), id: v.string(), analytics: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketAnalyticsId: t.procedure
    .input(v.object({ Bucket: v.string(), id: v.string(), analytics: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketAnalyticsId: t.procedure
    .input(v.object({ Bucket: v.string(), id: v.string(), analytics: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketCors: t.procedure
    .input(v.object({ Bucket: v.string(), cors: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketCors: t.procedure
    .input(v.object({ Bucket: v.string(), cors: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketCors: t.procedure
    .input(v.object({ Bucket: v.string(), cors: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketEncryption: t.procedure
    .input(v.object({ Bucket: v.string(), encryption: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketEncryption: t.procedure
    .input(v.object({ Bucket: v.string(), encryption: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketEncryption: t.procedure
    .input(v.object({ Bucket: v.string(), encryption: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketIntelligentTieringId: t.procedure
    .input(v.object({ Bucket: v.string(), id: v.string(), 'intelligent-tiering': v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketIntelligentTieringId: t.procedure
    .input(v.object({ Bucket: v.string(), id: v.string(), 'intelligent-tiering': v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketIntelligentTieringId: t.procedure
    .input(v.object({ Bucket: v.string(), id: v.string(), 'intelligent-tiering': v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketInventoryId: t.procedure
    .input(v.object({ Bucket: v.string(), id: v.string(), inventory: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketInventoryId: t.procedure
    .input(v.object({ Bucket: v.string(), id: v.string(), inventory: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketInventoryId: t.procedure
    .input(v.object({ Bucket: v.string(), id: v.string(), inventory: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLifecycle: t.procedure
    .input(v.object({ Bucket: v.string(), lifecycle: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketLifecycle: t.procedure
    .input(v.object({ Bucket: v.string(), lifecycle: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketLifecycle: t.procedure
    .input(v.object({ Bucket: v.string(), lifecycle: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketMetricsId: t.procedure
    .input(v.object({ Bucket: v.string(), id: v.string(), metrics: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketMetricsId: t.procedure
    .input(v.object({ Bucket: v.string(), id: v.string(), metrics: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketMetricsId: t.procedure
    .input(v.object({ Bucket: v.string(), id: v.string(), metrics: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketOwnershipControls: t.procedure
    .input(v.object({ Bucket: v.string(), ownershipControls: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketOwnershipControls: t.procedure
    .input(v.object({ Bucket: v.string(), ownershipControls: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketOwnershipControls: t.procedure
    .input(v.object({ Bucket: v.string(), ownershipControls: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketPolicy: t.procedure
    .input(v.object({ Bucket: v.string(), policy: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketPolicy: t.procedure
    .input(v.object({ Bucket: v.string(), policy: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketPolicy: t.procedure
    .input(v.object({ Bucket: v.string(), policy: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketReplication: t.procedure
    .input(v.object({ Bucket: v.string(), replication: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketReplication: t.procedure
    .input(v.object({ Bucket: v.string(), replication: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketReplication: t.procedure
    .input(v.object({ Bucket: v.string(), replication: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketTagging: t.procedure
    .input(v.object({ Bucket: v.string(), tagging: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketTagging: t.procedure
    .input(v.object({ Bucket: v.string(), tagging: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketTagging: t.procedure
    .input(v.object({ Bucket: v.string(), tagging: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketWebsite: t.procedure
    .input(v.object({ Bucket: v.string(), website: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketWebsite: t.procedure
    .input(v.object({ Bucket: v.string(), website: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketWebsite: t.procedure
    .input(v.object({ Bucket: v.string(), website: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKey: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        'response-cache-control': v.optional(v.string()),
        'response-content-disposition': v.optional(v.string()),
        'response-content-encoding': v.optional(v.string()),
        'response-content-language': v.optional(v.string()),
        'response-content-type': v.optional(v.string()),
        'response-expires': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        versionId: v.optional(v.string()),
        partNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKey: t.procedure
    .input(v.object({ Bucket: v.string(), Key: v.pipe(v.string(), v.minCodePoints(1)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketKey: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headBucketKey: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
        partNumber: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyTagging: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
        tagging: v.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyTagging: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
        tagging: v.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketKeyTagging: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
        tagging: v.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketDelete: t.procedure
    .input(v.object({ Bucket: v.string(), delete: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketPublicAccessBlock: t.procedure
    .input(v.object({ Bucket: v.string(), publicAccessBlock: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketPublicAccessBlock: t.procedure
    .input(v.object({ Bucket: v.string(), publicAccessBlock: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketPublicAccessBlock: t.procedure
    .input(v.object({ Bucket: v.string(), publicAccessBlock: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAccelerate: t.procedure
    .input(v.object({ Bucket: v.string(), accelerate: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketAccelerate: t.procedure
    .input(v.object({ Bucket: v.string(), accelerate: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAcl: t.procedure
    .input(v.object({ Bucket: v.string(), acl: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketAcl: t.procedure
    .input(v.object({ Bucket: v.string(), acl: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLifecycleDeprecated: t.procedure
    .input(v.object({ Bucket: v.string(), lifecycle: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketLifecycleDeprecated: t.procedure
    .input(v.object({ Bucket: v.string(), lifecycle: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLocation: t.procedure
    .input(v.object({ Bucket: v.string(), location: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLogging: t.procedure
    .input(v.object({ Bucket: v.string(), logging: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketLogging: t.procedure
    .input(v.object({ Bucket: v.string(), logging: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketNotification: t.procedure
    .input(v.object({ Bucket: v.string(), notification: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketNotification: t.procedure
    .input(v.object({ Bucket: v.string(), notification: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketNotificationDeprecated: t.procedure
    .input(v.object({ Bucket: v.string(), notification: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketNotificationDeprecated: t.procedure
    .input(v.object({ Bucket: v.string(), notification: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketPolicyStatus: t.procedure
    .input(v.object({ Bucket: v.string(), policyStatus: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketRequestPayment: t.procedure
    .input(v.object({ Bucket: v.string(), requestPayment: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketRequestPayment: t.procedure
    .input(v.object({ Bucket: v.string(), requestPayment: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketVersioning: t.procedure
    .input(v.object({ Bucket: v.string(), versioning: v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketVersioning: t.procedure
    .input(v.object({ Bucket: v.string(), versioning: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyAcl: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
        acl: v.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyAcl: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
        acl: v.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyAttributesXAmzObjectAttributes: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
        attributes: v.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyLegalHold: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
        'legal-hold': v.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyLegalHold: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
        'legal-hold': v.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketObjectLock: t.procedure
    .input(v.object({ Bucket: v.string(), 'object-lock': v.literal(true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketObjectLock: t.procedure
    .input(v.object({ Bucket: v.string(), 'object-lock': v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyRetention: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
        retention: v.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyRetention: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
        retention: v.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyTorrent: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        torrent: v.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAnalytics: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        'continuation-token': v.optional(v.string()),
        analytics: v.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketIntelligentTiering: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        'continuation-token': v.optional(v.string()),
        'intelligent-tiering': v.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketInventory: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        'continuation-token': v.optional(v.string()),
        inventory: v.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketMetrics: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        'continuation-token': v.optional(v.string()),
        metrics: v.literal(true),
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
      v.object({
        Bucket: v.string(),
        delimiter: v.optional(v.string()),
        'encoding-type': v.optional(
          v.pipe(
            v.literal('url'),
            v.description(
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
            ),
          ),
        ),
        'key-marker': v.optional(v.string()),
        'max-uploads': v.optional(v.pipe(v.number(), v.integer())),
        prefix: v.optional(v.string()),
        'upload-id-marker': v.optional(v.string()),
        MaxUploads: v.optional(v.string()),
        KeyMarker: v.optional(v.string()),
        UploadIdMarker: v.optional(v.string()),
        uploads: v.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketVersions: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        delimiter: v.optional(v.string()),
        'encoding-type': v.optional(
          v.pipe(
            v.literal('url'),
            v.description(
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
            ),
          ),
        ),
        'key-marker': v.optional(v.string()),
        'max-keys': v.optional(v.pipe(v.number(), v.integer())),
        prefix: v.optional(v.string()),
        'version-id-marker': v.optional(v.string()),
        MaxKeys: v.optional(v.string()),
        KeyMarker: v.optional(v.string()),
        VersionIdMarker: v.optional(v.string()),
        versions: v.literal(true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketListType2: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        delimiter: v.optional(v.string()),
        'encoding-type': v.optional(
          v.pipe(
            v.literal('url'),
            v.description(
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
            ),
          ),
        ),
        'max-keys': v.optional(v.pipe(v.number(), v.integer())),
        prefix: v.optional(v.string()),
        'continuation-token': v.optional(v.string()),
        'fetch-owner': v.optional(v.boolean()),
        'start-after': v.optional(v.string()),
        MaxKeys: v.optional(v.string()),
        ContinuationToken: v.optional(v.string()),
        'list-type': v.literal('2'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeyRestore: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        versionId: v.optional(v.string()),
        restore: v.literal(true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeySelectSelectType2: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        select: v.literal(true),
        'select-type': v.literal('2'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyPartNumberUploadId: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        partNumber: v.pipe(v.number(), v.integer()),
        uploadId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyXAmzCopySourcePartNumberUploadId: t.procedure
    .input(
      v.object({
        Bucket: v.string(),
        Key: v.pipe(v.string(), v.minCodePoints(1)),
        partNumber: v.pipe(v.number(), v.integer()),
        uploadId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
