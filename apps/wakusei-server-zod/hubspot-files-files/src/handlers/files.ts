import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CollectionResponseFileSchema,
  CollectionResponseFolderSchema,
  FileActionResponseSchema,
  FileSchema,
  FileStatSchema,
  FolderInputSchema,
  FolderSchema,
  ImportFromUrlInputSchema,
  ImportFromUrlTaskLocatorSchema,
  SignedUrlSchema,
} from '../components'

export const postFiles202609Files = os
  .route({
    method: 'POST',
    path: '/files/2026-09/files',
    tags: ['Files'],
    summary: 'Upload file',
    description:
      'Upload a new file to the HubSpot file manager. This endpoint allows you to specify the file, its name, and the folder where it should be stored. It supports additional options such as specifying a character set or additional options for the file.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFiles202609FilesImportFromUrlAsync = os
  .route({
    method: 'POST',
    path: '/files/2026-09/files/import-from-url/async',
    tags: ['Files'],
    summary: 'Import File',
    description:
      'Import a file asynchronously from a specified URL into the HubSpot file manager. This endpoint allows you to specify various parameters such as access level, duplicate validation strategy, and whether to overwrite existing files. The operation is processed asynchronously, and a task locator is returned to check the status of the import.',
    successStatus: 202,
    successDescription: 'accepted',
  })
  .input(ImportFromUrlInputSchema)
  .output(ImportFromUrlTaskLocatorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatus = os
  .route({
    method: 'GET',
    path: '/files/2026-09/files/import-from-url/async/tasks/{taskId}/status',
    tags: ['Files'],
    summary: 'Retrieve status',
    description:
      'Retrieve the status of an asynchronous file import task using the task ID. This endpoint provides information about the current state of the task, such as whether it is pending, processing, canceled, or complete.',
    successDescription: 'successful operation',
  })
  .input(z.object({ taskId: z.string().meta({ examples: [null] }) }))
  .output(FileActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFiles202609FilesSearch = os
  .route({
    method: 'GET',
    path: '/files/2026-09/files/search',
    tags: ['Files'],
    summary: 'Search files',
    description:
      'Search for files in the HubSpot account using various filters and criteria. This endpoint allows you to specify multiple query parameters to narrow down the search results based on properties like creation date, size, type, and more. It supports pagination and sorting to manage large sets of data effectively.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      allowsAnonymousAccess: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      before: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      createdAtGte: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      createdAtLte: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      encoding: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      expiresAt: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      expiresAtGte: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      expiresAtLte: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      extension: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      fileMd5: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      heightGte: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      heightLte: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      idGte: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      idLte: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ examples: [null] }),
          ),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      isUsableInContent: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      parentFolderIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ examples: [null] }),
          ),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      path: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      size: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      sizeGte: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      sizeLte: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      type: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      updatedAt: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      updatedAtGte: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      updatedAtLte: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      widthGte: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      widthLte: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponseFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFiles202609FilesStatPath = os
  .route({
    method: 'GET',
    path: '/files/2026-09/files/stat/{path}',
    tags: ['Files'],
    summary: 'Retrieve file stats',
    description:
      'Retrieve detailed statistics for a specific file or folder identified by its path. This endpoint provides information about the file or folder, which can be useful for managing and organizing files within your HubSpot account.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      path: z
        .string()
        .regex(/.+/)
        .meta({ examples: [null] }),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(FileStatSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFiles202609FilesFileId = os
  .route({
    method: 'GET',
    path: '/files/2026-09/files/{fileId}',
    tags: ['Files'],
    summary: 'Retrieve file',
    description: 'Retrieve file metadata using its ID.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      fileId: z
        .string()
        .regex(/\d+/)
        .meta({ examples: [null] }),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFiles202609FilesFileId = os
  .route({
    method: 'PUT',
    path: '/files/2026-09/files/{fileId}',
    tags: ['Files'],
    summary: 'Update file',
    description:
      "Update an existing file in your HubSpot account by specifying the file ID. This operation allows you to modify the file's content and other attributes. It requires the file to be identified by its unique fileId.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      fileId: z
        .string()
        .regex(/\d+/)
        .meta({ examples: [null] }),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFiles202609FilesFileId = os
  .route({
    method: 'DELETE',
    path: '/files/2026-09/files/{fileId}',
    tags: ['Files'],
    summary: 'Delete file',
    description:
      'Delete a specific file from your HubSpot account using its ID. This will delete it from the FileManager and make its url inaccessible',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      fileId: z
        .string()
        .regex(/\d+/)
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFiles202609FilesFileId = os
  .route({
    method: 'PATCH',
    path: '/files/2026-09/files/{fileId}',
    tags: ['Files'],
    summary: 'Update file',
    description:
      'Update the details of a specific file in your HubSpot account using its unique identifier. This operation allows you to modify file properties such as name, parent folder, and access settings. It is useful for managing file metadata and ensuring files are organized and accessible as needed.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      fileId: z
        .string()
        .regex(/\d+/)
        .meta({ examples: [null] }),
      access: z
        .enum([
          'HIDDEN_INDEXABLE',
          'HIDDEN_NOT_INDEXABLE',
          'HIDDEN_PRIVATE',
          'HIDDEN_SENSITIVE',
          'PRIVATE',
          'PUBLIC_INDEXABLE',
          'PUBLIC_NOT_INDEXABLE',
          'SENSITIVE',
        ])
        .meta({
          description:
            "The access level to update the file to. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
          examples: [null],
        })
        .exactOptional(),
      clearExpires: z
        .boolean()
        .meta({
          description: 'A boolean indicating whether to clear the expires TTL on the file.',
          examples: [null],
        }),
      expiresAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date and time when the file will expire, represented in ISO 8601 format.',
          examples: [null],
        })
        .exactOptional(),
      isUsableInContent: z
        .boolean()
        .meta({
          description: 'A boolean indicating whether the file can be used in content.',
          examples: [null],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'New Name to rename the file to.', examples: [null] })
        .exactOptional(),
      parentFolderId: z
        .string()
        .meta({
          description:
            'The ID of the parent folder where the file should be moved. This cannot be set in tandem with parentFolderPath.',
          examples: [null],
        })
        .exactOptional(),
      parentFolderPath: z
        .string()
        .meta({
          description:
            'The new parentFolder path to move the file to. This cannot be set in tandem with parentFolderId.',
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFiles202609FilesFileIdDownload = os
  .route({
    method: 'GET',
    path: '/files/2026-09/files/{fileId}/download',
    tags: ['Files'],
    summary: 'Download file',
    description:
      'Download a specific file from your HubSpot account using its ID. It is recommended that this endpoint is only used to access for SENSITIVE files. For PUBLIC files access via the public url. For PRIVATE files access via the signedUrl.',
  })
  .input(
    z.object({
      fileId: z
        .string()
        .regex(/\d+/)
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFiles202609FilesFileIdGdprDelete = os
  .route({
    method: 'DELETE',
    path: '/files/2026-09/files/{fileId}/gdpr-delete',
    tags: ['Files'],
    summary: 'GDPR Delete file',
    description:
      'Delete a file from your HubSpot account in compliance with GDPR regulations. This operation ensures that the specified file is permanently removed and cannot be recovered.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      fileId: z
        .string()
        .regex(/\d+/)
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFiles202609FilesFileIdSignedUrl = os
  .route({
    method: 'GET',
    path: '/files/2026-09/files/{fileId}/signed-url',
    tags: ['Files'],
    summary: 'Generate signed URL',
    description:
      'Generate a signed URL for a specific file in your HubSpot account. This endpoint allows you to specify the size of the file, the expiration time for the URL, and whether the image should be upscaled. It is useful for securely sharing files with a limited lifespan.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      fileId: z
        .string()
        .regex(/\d+/)
        .meta({ examples: [null] }),
      expirationSeconds: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      size: z
        .enum(['icon', 'medium', 'preview', 'thumb'])
        .meta({ examples: [null] })
        .exactOptional(),
      upscale: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(SignedUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFiles202609Folders = os
  .route({
    method: 'POST',
    path: '/files/2026-09/folders',
    tags: ['Folders'],
    summary: 'Create folder',
    description:
      'Create a new folder in the HubSpot file manager. This endpoint allows you to organize files by creating folders, which can be nested within other folders by specifying a parent folder ID or path.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(FolderInputSchema)
  .output(FolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFiles202609FoldersSearch = os
  .route({
    method: 'GET',
    path: '/files/2026-09/folders/search',
    tags: ['Folders'],
    summary: 'Search folders',
    description:
      'Search for folders in the HubSpot file manager using various query parameters to filter results. This endpoint allows you to retrieve folders based on specific criteria such as creation date, update date, folder name, and parent folder IDs. It supports pagination and sorting to help manage large sets of data efficiently.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      before: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      createdAtGte: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      createdAtLte: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      idGte: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      idLte: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] })
        .exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ examples: [null] }),
          ),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      parentFolderIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ examples: [null] }),
          ),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      path: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      updatedAt: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      updatedAtGte: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
      updatedAtLte: z.iso
        .datetime({ offset: true })
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponseFolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFiles202609FoldersFolderId = os
  .route({
    method: 'GET',
    path: '/files/2026-09/folders/{folderId}',
    tags: ['Folders'],
    summary: 'Retrieve folder',
    description: 'Retrieve folder metadata by its ID.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      folderId: z
        .string()
        .regex(/\d+/)
        .meta({ examples: [null] }),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(FolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFiles202609FoldersFolderId = os
  .route({
    method: 'DELETE',
    path: '/files/2026-09/folders/{folderId}',
    tags: ['Folders'],
    summary: 'Delete folder by ID',
    description:
      'Delete a folder in your HubSpot account using its ID. This operation deletes the folder and its contents recursively.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      folderId: z
        .string()
        .regex(/\d+/)
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFiles202609FoldersFolderId = os
  .route({
    method: 'PATCH',
    path: '/files/2026-09/folders/{folderId}',
    tags: ['Folders'],
    summary: 'Update folder',
    description:
      "Update the details of a specific folder in the file manager by providing the folder's unique identifier. This operation allows you to modify folder attributes such as its name or parent folder ID.",
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      folderId: z
        .string()
        .regex(/\d+/)
        .meta({ examples: [null] }),
      name: z
        .string()
        .meta({ description: 'The new name for the folder.', examples: [null] })
        .exactOptional(),
      parentFolderId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The ID of the parent folder to which this folder will be moved. ',
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .output(FolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFiles202609FoldersFolderPath = os
  .route({
    method: 'GET',
    path: '/files/2026-09/folders/{folderPath}',
    tags: ['Folders'],
    summary: 'Retrieve folder by path',
    description: 'Retrieve details about a specific folder in the file manager using its path.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      folderPath: z
        .string()
        .regex(/.+/)
        .meta({ examples: [null] }),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(FolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFiles202609FoldersFolderPath = os
  .route({
    method: 'DELETE',
    path: '/files/2026-09/folders/{folderPath}',
    tags: ['Folders'],
    summary: 'Delete folder by path',
    description:
      'Delete a folder in your HubSpot account using its path. This operation deletes the folder and its contents recursively.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      folderPath: z
        .string()
        .regex(/.+/)
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
