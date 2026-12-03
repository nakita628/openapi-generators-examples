import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  getBucketKeyUploadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          'max-parts': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'part-number-marker': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          uploadId: Schema.String,
          MaxParts: Schema.optionalKey(Schema.String),
          PartNumberMarker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeyUploadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          uploadId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketKeyUploadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          uploadId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyXAmzCopySource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          delimiter: Schema.optionalKey(Schema.String),
          'encoding-type': Schema.optionalKey(
            Schema.Literal('url').annotate({
              description:
                'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
            }),
          ),
          marker: Schema.optionalKey(Schema.String),
          'max-keys': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          prefix: Schema.optionalKey(Schema.String),
          MaxKeys: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucket: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Bucket: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucket: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Bucket: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headBucket: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Bucket: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeyUploads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          uploads: Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAnalyticsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          id: Schema.String,
          analytics: Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketAnalyticsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          id: Schema.String,
          analytics: Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketAnalyticsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          id: Schema.String,
          analytics: Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketCors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, cors: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketCors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, cors: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketCors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, cors: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketEncryption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, encryption: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketEncryption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, encryption: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketEncryption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, encryption: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketIntelligentTieringId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          id: Schema.String,
          'intelligent-tiering': Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketIntelligentTieringId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          id: Schema.String,
          'intelligent-tiering': Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketIntelligentTieringId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          id: Schema.String,
          'intelligent-tiering': Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketInventoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          id: Schema.String,
          inventory: Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketInventoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          id: Schema.String,
          inventory: Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketInventoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          id: Schema.String,
          inventory: Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLifecycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, lifecycle: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketLifecycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, lifecycle: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketLifecycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, lifecycle: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketMetricsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, id: Schema.String, metrics: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketMetricsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, id: Schema.String, metrics: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketMetricsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, id: Schema.String, metrics: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketOwnershipControls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, ownershipControls: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketOwnershipControls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, ownershipControls: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketOwnershipControls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, ownershipControls: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, policy: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, policy: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, policy: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketReplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, replication: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketReplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, replication: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketReplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, replication: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketTagging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, tagging: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketTagging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, tagging: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketTagging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, tagging: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketWebsite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, website: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketWebsite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, website: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketWebsite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, website: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          'response-cache-control': Schema.optionalKey(Schema.String),
          'response-content-disposition': Schema.optionalKey(Schema.String),
          'response-content-encoding': Schema.optionalKey(Schema.String),
          'response-content-language': Schema.optionalKey(Schema.String),
          'response-content-type': Schema.optionalKey(Schema.String),
          'response-expires': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          versionId: Schema.optionalKey(Schema.String),
          partNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headBucketKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
          partNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyTagging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
          tagging: Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyTagging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
          tagging: Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketKeyTagging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
          tagging: Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, delete: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketPublicAccessBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, publicAccessBlock: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketPublicAccessBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, publicAccessBlock: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketPublicAccessBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, publicAccessBlock: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAccelerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, accelerate: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketAccelerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, accelerate: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, acl: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, acl: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLifecycleDeprecated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, lifecycle: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketLifecycleDeprecated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, lifecycle: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, location: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketLogging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, logging: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketLogging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, logging: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, notification: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, notification: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketNotificationDeprecated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, notification: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketNotificationDeprecated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, notification: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketPolicyStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, policyStatus: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketRequestPayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, requestPayment: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketRequestPayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, requestPayment: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketVersioning: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, versioning: Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketVersioning: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, versioning: Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
          acl: Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
          acl: Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyAttributesXAmzObjectAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
          attributes: Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyLegalHold: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
          'legal-hold': Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyLegalHold: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
          'legal-hold': Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketObjectLock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, 'object-lock': Schema.Literal(true) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketObjectLock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Bucket: Schema.String, 'object-lock': Schema.Literal(true) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyRetention: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
          retention: Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyRetention: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
          retention: Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketKeyTorrent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          torrent: Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          'continuation-token': Schema.optionalKey(Schema.String),
          analytics: Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketIntelligentTiering: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          'continuation-token': Schema.optionalKey(Schema.String),
          'intelligent-tiering': Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketInventory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          'continuation-token': Schema.optionalKey(Schema.String),
          inventory: Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          'continuation-token': Schema.optionalKey(Schema.String),
          metrics: Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBucketUploads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          delimiter: Schema.optionalKey(Schema.String),
          'encoding-type': Schema.optionalKey(
            Schema.Literal('url').annotate({
              description:
                'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
            }),
          ),
          'key-marker': Schema.optionalKey(Schema.String),
          'max-uploads': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          prefix: Schema.optionalKey(Schema.String),
          'upload-id-marker': Schema.optionalKey(Schema.String),
          MaxUploads: Schema.optionalKey(Schema.String),
          KeyMarker: Schema.optionalKey(Schema.String),
          UploadIdMarker: Schema.optionalKey(Schema.String),
          uploads: Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          delimiter: Schema.optionalKey(Schema.String),
          'encoding-type': Schema.optionalKey(
            Schema.Literal('url').annotate({
              description:
                'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
            }),
          ),
          'key-marker': Schema.optionalKey(Schema.String),
          'max-keys': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          prefix: Schema.optionalKey(Schema.String),
          'version-id-marker': Schema.optionalKey(Schema.String),
          MaxKeys: Schema.optionalKey(Schema.String),
          KeyMarker: Schema.optionalKey(Schema.String),
          VersionIdMarker: Schema.optionalKey(Schema.String),
          versions: Schema.Literal(true),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketListType2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          delimiter: Schema.optionalKey(Schema.String),
          'encoding-type': Schema.optionalKey(
            Schema.Literal('url').annotate({
              description:
                'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
            }),
          ),
          'max-keys': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          prefix: Schema.optionalKey(Schema.String),
          'continuation-token': Schema.optionalKey(Schema.String),
          'fetch-owner': Schema.optionalKey(Schema.Boolean),
          'start-after': Schema.optionalKey(Schema.String),
          MaxKeys: Schema.optionalKey(Schema.String),
          ContinuationToken: Schema.optionalKey(Schema.String),
          'list-type': Schema.Literal('2'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeyRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          versionId: Schema.optionalKey(Schema.String),
          restore: Schema.Literal(true),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketKeySelectSelectType2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          select: Schema.Literal(true),
          'select-type': Schema.Literal('2'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyPartNumberUploadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          partNumber: Schema.Number.check(Schema.isInt()),
          uploadId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBucketKeyXAmzCopySourcePartNumberUploadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Bucket: Schema.String,
          Key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          partNumber: Schema.Number.check(Schema.isInt()),
          uploadId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
