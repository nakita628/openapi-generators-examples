import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BucketListSchema, BucketSchema, FileListSchema, FileSchema } from '../components'

const t = initTRPC.create()

export const storageRouter = t.router({
  getStorageBuckets: t.procedure
    .input(
      v.object({
        queries: v.optional(v.array(v.string()), []),
        search: v.optional(v.string(), ''),
      }),
    )
    .output(BucketListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorageBuckets: t.procedure
    .input(
      v.object({
        bucketId: v.pipe(
          v.string(),
          v.description(
            "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          ),
        ),
        name: v.pipe(v.string(), v.description('Bucket name')),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        fileSecurity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
            ),
          ),
        ),
        maximumFileSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum file size allowed in bytes. Maximum allowed value is 30MB.'),
          ),
        ),
        allowedFileExtensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
            ),
          ),
        ),
        compression: v.optional(
          v.pipe(
            v.picklist(['none', 'gzip', 'zstd']),
            v.description(
              "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
            ),
          ),
        ),
        encryption: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
            ),
          ),
        ),
        antivirus: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
            ),
          ),
        ),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketId: t.procedure
    .input(v.object({ bucketId: v.string() }))
    .output(BucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStorageBucketsBucketId: t.procedure
    .input(
      v.object({
        bucketId: v.string(),
        name: v.pipe(v.string(), v.description('Bucket name')),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        fileSecurity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
            ),
          ),
        ),
        maximumFileSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum file size allowed in bytes. Maximum allowed value is 30MB.'),
          ),
        ),
        allowedFileExtensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
            ),
          ),
        ),
        compression: v.optional(
          v.pipe(
            v.picklist(['none', 'gzip', 'zstd']),
            v.description(
              "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
            ),
          ),
        ),
        encryption: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
            ),
          ),
        ),
        antivirus: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
            ),
          ),
        ),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStorageBucketsBucketId: t.procedure
    .input(v.object({ bucketId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFiles: t.procedure
    .input(
      v.object({
        bucketId: v.string(),
        queries: v.optional(v.array(v.string()), []),
        search: v.optional(v.string(), ''),
      }),
    )
    .output(FileListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorageBucketsBucketIdFiles: t.procedure
    .input(v.object({ bucketId: v.string() }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileId: t.procedure
    .input(v.object({ bucketId: v.string(), fileId: v.string() }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStorageBucketsBucketIdFilesFileId: t.procedure
    .input(
      v.object({
        bucketId: v.string(),
        fileId: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('Name of the file'))),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
            ),
          ),
        ),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStorageBucketsBucketIdFilesFileId: t.procedure
    .input(v.object({ bucketId: v.string(), fileId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileIdDownload: t.procedure
    .input(
      v.object({ bucketId: v.string(), fileId: v.string(), token: v.optional(v.string(), '') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileIdPreview: t.procedure
    .input(
      v.object({
        bucketId: v.string(),
        fileId: v.string(),
        width: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        height: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        gravity: v.optional(
          v.picklist([
            'center',
            'top-left',
            'top',
            'top-right',
            'left',
            'right',
            'bottom-left',
            'bottom',
            'bottom-right',
          ]),
          'center',
        ),
        quality: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          -1,
        ),
        borderWidth: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        borderColor: v.optional(v.string(), ''),
        borderRadius: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        opacity: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          1,
        ),
        rotation: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        background: v.optional(v.string(), ''),
        output: v.optional(v.picklist(['jpg', 'jpeg', 'png', 'webp', 'heic', 'avif', 'gif'])),
        token: v.optional(v.string(), ''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileIdView: t.procedure
    .input(
      v.object({ bucketId: v.string(), fileId: v.string(), token: v.optional(v.string(), '') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
