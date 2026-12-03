import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BucketListSchema, BucketSchema, FileListSchema, FileSchema } from '../components'

const t = initTRPC.create()

export const storageRouter = t.router({
  getStorageBuckets: t.procedure
    .input(
      z.object({
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(BucketListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorageBuckets: t.procedure
    .input(
      z.object({
        bucketId: z
          .string()
          .meta({
            description:
              "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
          }),
        name: z.string().meta({ description: 'Bucket name' }),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        fileSecurity: z
          .boolean()
          .meta({
            description:
              'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
          })
          .exactOptional(),
        maximumFileSize: z
          .int()
          .meta({
            description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
          })
          .exactOptional(),
        allowedFileExtensions: z
          .array(z.string())
          .meta({
            description:
              'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
          })
          .exactOptional(),
        compression: z
          .enum(['none', 'gzip', 'zstd'])
          .meta({
            description:
              "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
          })
          .exactOptional(),
        encryption: z
          .boolean()
          .meta({
            description:
              "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
          })
          .exactOptional(),
        antivirus: z
          .boolean()
          .meta({
            description:
              "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
          })
          .exactOptional(),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketId: t.procedure
    .input(z.object({ bucketId: z.string() }))
    .output(BucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStorageBucketsBucketId: t.procedure
    .input(
      z.object({
        bucketId: z.string(),
        name: z.string().meta({ description: 'Bucket name' }),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        fileSecurity: z
          .boolean()
          .meta({
            description:
              'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
          })
          .exactOptional(),
        maximumFileSize: z
          .int()
          .meta({
            description: 'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
          })
          .exactOptional(),
        allowedFileExtensions: z
          .array(z.string())
          .meta({
            description:
              'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
          })
          .exactOptional(),
        compression: z
          .enum(['none', 'gzip', 'zstd'])
          .meta({
            description:
              "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
          })
          .exactOptional(),
        encryption: z
          .boolean()
          .meta({
            description:
              "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
          })
          .exactOptional(),
        antivirus: z
          .boolean()
          .meta({
            description:
              "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
          })
          .exactOptional(),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStorageBucketsBucketId: t.procedure
    .input(z.object({ bucketId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFiles: t.procedure
    .input(
      z.object({
        bucketId: z.string(),
        queries: z.array(z.string()).default([]).exactOptional(),
        search: z.string().default('').exactOptional(),
      }),
    )
    .output(FileListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStorageBucketsBucketIdFiles: t.procedure
    .input(z.object({ bucketId: z.string() }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileId: t.procedure
    .input(z.object({ bucketId: z.string(), fileId: z.string() }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStorageBucketsBucketIdFilesFileId: t.procedure
    .input(
      z.object({
        bucketId: z.string(),
        fileId: z.string(),
        name: z.string().meta({ description: 'Name of the file' }).exactOptional(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStorageBucketsBucketIdFilesFileId: t.procedure
    .input(z.object({ bucketId: z.string(), fileId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileIdDownload: t.procedure
    .input(
      z.object({
        bucketId: z.string(),
        fileId: z.string(),
        token: z.string().default('').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileIdPreview: t.procedure
    .input(
      z.object({
        bucketId: z.string(),
        fileId: z.string(),
        width: z.int32().default(0).exactOptional(),
        height: z.int32().default(0).exactOptional(),
        gravity: z
          .enum([
            'center',
            'top-left',
            'top',
            'top-right',
            'left',
            'right',
            'bottom-left',
            'bottom',
            'bottom-right',
          ])
          .default('center')
          .exactOptional(),
        quality: z.int32().default(-1).exactOptional(),
        borderWidth: z.int32().default(0).exactOptional(),
        borderColor: z.string().default('').exactOptional(),
        borderRadius: z.int32().default(0).exactOptional(),
        opacity: z.float32().default(1).exactOptional(),
        rotation: z.int32().default(0).exactOptional(),
        background: z.string().default('').exactOptional(),
        output: z.enum(['jpg', 'jpeg', 'png', 'webp', 'heic', 'avif', 'gif']).exactOptional(),
        token: z.string().default('').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStorageBucketsBucketIdFilesFileIdView: t.procedure
    .input(
      z.object({
        bucketId: z.string(),
        fileId: z.string(),
        token: z.string().default('').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
