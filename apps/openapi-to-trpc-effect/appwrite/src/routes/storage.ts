import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BucketListSchema, BucketSchema, FileListSchema, FileSchema } from '../components'

const t = initTRPC.create()

export const storageRouter = t.router({
  getStorageBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queries: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorageBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketId: Schema.String.annotate({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
          name: Schema.String.annotate({ description: 'Bucket name' }),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            }),
          ),
          fileSecurity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
            }),
          ),
          maximumFileSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
            }),
          ),
          allowedFileExtensions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
            }),
          ),
          compression: Schema.optionalKey(
            Schema.Literals(['none', 'gzip', 'zstd']).annotate({
              description:
                "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
            }),
          ),
          encryption: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
            }),
          ),
          antivirus: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BucketSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStorageBucketsBucketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketId: Schema.String,
          name: Schema.String.annotate({ description: 'Bucket name' }),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            }),
          ),
          fileSecurity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
            }),
          ),
          maximumFileSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
            }),
          ),
          allowedFileExtensions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
            }),
          ),
          compression: Schema.optionalKey(
            Schema.Literals(['none', 'gzip', 'zstd']).annotate({
              description:
                "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
            }),
          ),
          encryption: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
            }),
          ),
          antivirus: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStorageBucketsBucketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketId: Schema.String,
          queries: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorageBucketsBucketIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String, fileId: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStorageBucketsBucketIdFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketId: Schema.String,
          fileId: Schema.String,
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the file' })),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStorageBucketsBucketIdFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bucketId: Schema.String, fileId: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketId: Schema.String,
          fileId: Schema.String,
          token: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileIdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketId: Schema.String,
          fileId: Schema.String,
          width: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          height: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          gravity: Schema.Literals([
            'center',
            'top-left',
            'top',
            'top-right',
            'left',
            'right',
            'bottom-left',
            'bottom',
            'bottom-right',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('center'))),
          quality: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          borderWidth: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          borderColor: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          borderRadius: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          opacity: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          rotation: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          background: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          output: Schema.optionalKey(
            Schema.Literals(['jpg', 'jpeg', 'png', 'webp', 'heic', 'avif', 'gif']),
          ),
          token: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileIdView: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketId: Schema.String,
          fileId: Schema.String,
          token: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
