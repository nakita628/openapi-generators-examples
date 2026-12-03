import { os } from '@orpc/server'
import { type } from 'arktype'
import { BucketListSchema, BucketSchema, FileListSchema, FileSchema } from '../components'

export const getStorageBuckets = os
  .route({
    method: 'GET',
    path: '/storage/buckets',
    tags: ['storage'],
    summary: 'List buckets',
    description:
      'Get a list of all the storage buckets. You can use the query params to filter your results.',
    successDescription: 'Buckets List',
  })
  .input(
    type({
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
    }),
  )
  .output(BucketListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStorageBuckets = os
  .route({
    method: 'POST',
    path: '/storage/buckets',
    tags: ['storage'],
    summary: 'Create bucket',
    description: 'Create a new storage bucket.',
    successStatus: 201,
    successDescription: 'Bucket',
  })
  .input(
    type({
      bucketId: type('string').describe(
        "Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
      ),
      name: type('string').describe('Bucket name'),
      'permissions?': type('string[]').describe(
        'An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'fileSecurity?': type('boolean').describe(
        'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'enabled?': type('boolean').describe(
        "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
      ),
      'maximumFileSize?': type('number.integer').describe(
        'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
      ),
      'allowedFileExtensions?': type('string[]').describe(
        'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
      ),
      'compression?': type("'none' | 'gzip' | 'zstd'").describe(
        "Compression algorithm choosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
      ),
      'encryption?': type('boolean').describe(
        "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
      ),
      'antivirus?': type('boolean').describe(
        "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
      ),
    }),
  )
  .output(BucketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStorageBucketsBucketId = os
  .route({
    method: 'GET',
    path: '/storage/buckets/{bucketId}',
    tags: ['storage'],
    summary: 'Get bucket',
    description:
      'Get a storage bucket by its unique ID. This endpoint response returns a JSON object with the storage bucket metadata.',
    successDescription: 'Bucket',
  })
  .input(type({ bucketId: type('string') }))
  .output(BucketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStorageBucketsBucketId = os
  .route({
    method: 'PUT',
    path: '/storage/buckets/{bucketId}',
    tags: ['storage'],
    summary: 'Update bucket',
    description: 'Update a storage bucket by its unique ID.',
    successDescription: 'Bucket',
  })
  .input(
    type({
      bucketId: type('string'),
      name: type('string').describe('Bucket name'),
      'permissions?': type('string[]').describe(
        'An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'fileSecurity?': type('boolean').describe(
        'Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
      'enabled?': type('boolean').describe(
        "Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.",
      ),
      'maximumFileSize?': type('number.integer').describe(
        'Maximum file size allowed in bytes. Maximum allowed value is 30MB.',
      ),
      'allowedFileExtensions?': type('string[]').describe(
        'Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.',
      ),
      'compression?': type("'none' | 'gzip' | 'zstd'").describe(
        "Compression algorithm choosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled",
      ),
      'encryption?': type('boolean').describe(
        "Is encryption enabled? For file size above 20MB encryption is skipped even if it's enabled",
      ),
      'antivirus?': type('boolean').describe(
        "Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled",
      ),
    }),
  )
  .output(BucketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStorageBucketsBucketId = os
  .route({
    method: 'DELETE',
    path: '/storage/buckets/{bucketId}',
    tags: ['storage'],
    summary: 'Delete bucket',
    description: 'Delete a storage bucket by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ bucketId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStorageBucketsBucketIdFiles = os
  .route({
    method: 'GET',
    path: '/storage/buckets/{bucketId}/files',
    tags: ['storage'],
    summary: 'List files',
    description:
      'Get a list of all the user files. You can use the query params to filter your results.',
    successDescription: 'Files List',
  })
  .input(
    type({
      bucketId: type('string'),
      'queries?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': type('string'),
    }),
  )
  .output(FileListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStorageBucketsBucketIdFiles = os
  .route({
    method: 'POST',
    path: '/storage/buckets/{bucketId}/files',
    tags: ['storage'],
    summary: 'Create file',
    description:
      "Create a new file. Before using this route, you should create a new bucket resource using either a [server integration](https://appwrite.io/docs/server/storage#storageCreateBucket) API or directly from your Appwrite console.\n\nLarger files should be uploaded using multiple requests with the [content-range](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Range) header to send a partial request with a maximum supported chunk of `5MB`. The `content-range` header values should always be in bytes.\n\nWhen the first request is sent, the server will return the **File** object, and the subsequent part request must include the file's **id** in `x-appwrite-id` header to allow the server to know that the partial upload is for the existing file and not for a new one.\n\nIf you're creating a new file using one of the Appwrite SDKs, all the chunking logic will be managed by the SDK internally.\n",
    successStatus: 201,
    successDescription: 'File',
  })
  .input(type({ bucketId: type('string') }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStorageBucketsBucketIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/storage/buckets/{bucketId}/files/{fileId}',
    tags: ['storage'],
    summary: 'Get file',
    description:
      'Get a file by its unique ID. This endpoint response returns a JSON object with the file metadata.',
    successDescription: 'File',
  })
  .input(type({ bucketId: type('string'), fileId: type('string') }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putStorageBucketsBucketIdFilesFileId = os
  .route({
    method: 'PUT',
    path: '/storage/buckets/{bucketId}/files/{fileId}',
    tags: ['storage'],
    summary: 'Update file',
    description:
      'Update a file by its unique ID. Only users with write permissions have access to update this resource.',
    successDescription: 'File',
  })
  .input(
    type({
      bucketId: type('string'),
      fileId: type('string'),
      'name?': type('string').describe('Name of the file'),
      'permissions?': type('string[]').describe(
        'An array of permission string. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).',
      ),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteStorageBucketsBucketIdFilesFileId = os
  .route({
    method: 'DELETE',
    path: '/storage/buckets/{bucketId}/files/{fileId}',
    tags: ['storage'],
    summary: 'Delete file',
    description:
      'Delete a file by its unique ID. Only users with write permissions have access to delete this resource.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ bucketId: type('string'), fileId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStorageBucketsBucketIdFilesFileIdDownload = os
  .route({
    method: 'GET',
    path: '/storage/buckets/{bucketId}/files/{fileId}/download',
    tags: ['storage'],
    summary: 'Get file for download',
    description:
      "Get a file content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.",
    successDescription: 'File',
  })
  .input(type({ bucketId: type('string'), fileId: type('string'), 'token?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStorageBucketsBucketIdFilesFileIdPreview = os
  .route({
    method: 'GET',
    path: '/storage/buckets/{bucketId}/files/{fileId}/preview',
    tags: ['storage'],
    summary: 'Get file preview',
    description:
      'Get a file preview image. Currently, this method supports preview for image files (jpg, png, and gif), other supported formats, like pdf, docs, slides, and spreadsheets, will return the file icon image. You can also pass query string arguments for cutting and resizing your preview image. Preview is supported only for image files smaller than 10MB.',
    successDescription: 'Image',
  })
  .input(
    type({
      bucketId: type('string'),
      fileId: type('string'),
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'gravity?': type(
        "'center' | 'top-left' | 'top' | 'top-right' | 'left' | 'right' | 'bottom-left' | 'bottom' | 'bottom-right'",
      ),
      'quality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'borderWidth?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'borderColor?': type('string'),
      'borderRadius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'opacity?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'rotation?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'background?': type('string'),
      'output?': type("'jpg' | 'jpeg' | 'png' | 'webp' | 'heic' | 'avif' | 'gif'"),
      'token?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStorageBucketsBucketIdFilesFileIdView = os
  .route({
    method: 'GET',
    path: '/storage/buckets/{bucketId}/files/{fileId}/view',
    tags: ['storage'],
    summary: 'Get file for view',
    description:
      "Get a file content by its unique ID. This endpoint is similar to the download method but returns with no  'Content-Disposition: attachment' header.",
    successDescription: 'File',
  })
  .input(type({ bucketId: type('string'), fileId: type('string'), 'token?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
