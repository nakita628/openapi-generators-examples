import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AppItemAssociationsSchema,
  ClassificationSchema,
  CollaborationsSchema,
  CommentsSchema,
  FileFullSchema,
  FileVersionFullSchema,
  FileVersionsSchema,
  FilesSchema,
  MetadataFullSchema,
  MetadatasSchema,
  SharedLinkOtpWritableSchema,
  SkillCardSchema,
  SkillCardsMetadataSchema,
  TasksSchema,
  TrashFileRestoredSchema,
  TrashFileSchema,
  UploadPartPlanSchema,
  UploadPartSchema,
  UploadPartsSchema,
  UploadSessionPlanResponseSchema,
  UploadSessionSchema,
  UploadedPartSchema,
  WatermarkSchema,
} from '../components'

export const getFilesFileId = os
  .route({
    method: 'GET',
    path: '/files/{file_id}',
    tags: ['Files'],
    summary: 'Get file information',
    description: 'Retrieves the details about a file.',
    successDescription:
      'Returns a file object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
  })
  .input(
    type({
      file_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(FileFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileId = os
  .route({
    method: 'POST',
    path: '/files/{file_id}',
    tags: ['Trashed files'],
    summary: 'Restore file',
    description:
      'Restores a file that has been moved to the trash.\n\nAn optional new parent ID can be provided to restore the file to in case the\noriginal folder has been deleted.',
    successStatus: 201,
    successDescription: 'Returns a file object when the file has been restored.',
  })
  .input(
    type({
      file_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'name?': type('string').describe('An optional new name for the file.'),
      'parent?': type(
        type({ 'id?': type('string').describe('The ID of parent item.') }).describe(
          'The parent for this item.',
        ),
      ).and(
        type('unknown').describe(
          'Specifies an optional ID of a folder to restore the file to\nwhen the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the file to if the original location\nhas been deleted.',
        ),
      ),
    }),
  )
  .output(TrashFileRestoredSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFilesFileId = os
  .route({
    method: 'PUT',
    path: '/files/{file_id}',
    tags: ['Files'],
    summary: 'Update file',
    description:
      'Updates a file. This can be used to rename or move a file,\ncreate a shared link, or lock a file.',
    successDescription:
      'Returns a file object.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
  })
  .input(
    type({
      file_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'name?': type('string').describe(
        'An optional different name for the file. This can be used to\nrename the file.\n\nFile names must be unique within their parent folder. The name check is case-insensitive, so a file\nnamed `New File` cannot be created in a parent folder that already contains a folder named `new file`.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The description for a file. This can be seen in the right-hand sidebar panel\nwhen viewing a file in the Box web app. Additionally, this index is used in\nthe search index of the file, allowing users to find the file by the content\nin the description.',
        ),
      'parent?': type(
        type({
          'id?': type('string').describe('The ID of parent item.'),
          'user_id?': type('string').describe(
            'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
          ),
        }).describe('The parent for this item.'),
      ).and(
        type('unknown').describe(
          'An optional new parent folder for the file. This can be used\nto move the file to a new folder.',
        ),
      ),
      'shared_link?': type(
        type(
          type({
            'access?': type("'open' | 'company' | 'collaborators'").describe(
              'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
            ),
            'password?': type('string | null').describe(
              'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
            ),
            'vanity_name?': type('string').describe(
              'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared links.',
            ),
            'unshared_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts.',
            ),
            'permissions?': type({
              'can_download?': type('boolean').describe(
                'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
              ),
            }),
            'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
              type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
            ),
          }).describe(
            'Defines a shared link for an item. Set this to `null` to remove\nthe shared link.',
          ),
        ).and(
          type('unknown').describe(
            'Defines a shared link for a file. Set this to `null` to remove\nthe shared link.',
          ),
        ),
      ).or('null'),
      'lock?': type(
        type({
          'access?': type("'lock'").describe('The type of this object.'),
          'expires_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Defines the time at which the lock expires.'),
          'is_download_prevented?': type('boolean').describe(
            'Defines if the file can be downloaded while it is locked.',
          ),
          type: 'unknown',
        }),
      )
        .or('null')
        .describe(
          'Defines a lock on an item. This prevents the item from being\nmoved, renamed, or otherwise changed by anyone other than the user\nwho created the lock.\n\nSet this to `null` to remove the lock.',
        ),
      'disposition_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The retention expiration timestamp for the given file. This\ndate cannot be shortened once set on a file.',
      ),
      'permissions?': type({
        'can_download?': type("'open' | 'company'").describe(
          "Defines who is allowed to download this file. The possible\nvalues are either `open` for everyone or `company` for\nthe other members of the user's enterprise.\n\nThis setting overrides the download permissions that are\nnormally part of the `role` of a collaboration. When set to\n`company`, this essentially removes the download option for\nexternal users with `viewer` or `editor` a roles.",
        ),
      }).describe('Defines who can download a file.'),
      'collections?': type(
        type(
          type({
            'id?': type('string').describe('The unique identifier for this object.'),
            'type?': type('string').describe('The type for this object.'),
          }).describe('The bare basic reference for an object.'),
        ).array(),
      )
        .or('null')
        .describe(
          'An array of collections to make this file\na member of. Currently\nwe only support the `favorites` collection.\n\nTo get the ID for a collection, use the\n[List all collections][1] endpoint.\n\nPassing an empty array `[]` or `null` will remove\nthe file from all collections.\n\n[1]: https://developer.box.com/reference/get-collections',
        ),
      'tags?': type('string[]')
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          "The tags for this item. These tags are shown in\nthe Box web app and mobile apps next to an item.\n\nTo add or remove a tag, retrieve the item's current tags,\nmodify them, and then update this field.\n\nThere is a limit of 100 tags per item, and 10,000\nunique tags per enterprise.",
        ),
    }),
  )
  .output(FileFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileId = os
  .route({
    method: 'DELETE',
    path: '/files/{file_id}',
    tags: ['Files'],
    summary: 'Delete file',
    description:
      'Deletes a file, either permanently or by moving it to\nthe trash.\n\nThe enterprise settings determine whether the item will\nbe permanently deleted from Box or moved to the trash.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the file has been successfully\ndeleted.',
  })
  .input(type({ file_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdAppItemAssociations = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/app_item_associations',
    tags: ['App item associations'],
    summary: 'List file app item associations',
    description:
      '**This is a beta feature, which means that its availability might be limited.**\nReturns all app items the file is associated with. This includes app items\nassociated with ancestors of the file. Assuming the context user has access\nto the file, the type/ids are revealed even if the context user does not\nhave **View** permission on the app item.',
    successDescription:
      'Returns a collection of app item objects. If there are no\napp items on this file, an empty collection will be returned.\nThis list includes app items on ancestors of this File.',
  })
  .input(
    type({
      file_id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': type('string'),
      'application_type?': type('string'),
    }),
  )
  .output(AppItemAssociationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdContent = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/content',
    tags: ['Downloads'],
    summary: 'Download file',
    description: 'Returns the contents of a file in binary format.',
    successDescription:
      'Returns the requested file if the client has the **follow\nredirects** setting enabled to automatically\nfollow HTTP `3xx` responses as redirects. If not, the request\nwill return `302` instead.\nFor details, see\nthe [download file guide](https://developer.box.com/guides/downloads/file#download-url).',
  })
  .input(
    type({ file_id: type('string'), 'version?': type('string'), 'access_token?': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdContent = os
  .route({
    method: 'POST',
    path: '/files/{file_id}/content',
    tags: ['Uploads'],
    summary: 'Upload file version',
    description:
      "Update a file's content. For file sizes over 50MB we recommend\nusing the Chunk Upload APIs.\n\nThe `attributes` part of the body must come **before** the\n`file` part. Requests that do not follow this format when\nuploading the file will receive a HTTP `400` error with a\n`metadata_after_file_contents` error code.",
    successDescription: 'Returns the new file object in a list.',
  })
  .input(
    type({
      file_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(FilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesContent = os
  .route({
    method: 'POST',
    path: '/files/content',
    tags: ['Uploads'],
    summary: 'Upload file',
    description:
      'Uploads a small file to Box. For file sizes over 50MB we recommend\nusing the Chunk Upload APIs.\n\nThe `attributes` part of the body must come **before** the\n`file` part. Requests that do not follow this format when\nuploading the file will receive a HTTP `400` error with a\n`metadata_after_file_contents` error code.',
    successStatus: 201,
    successDescription: 'Returns the new file object in a list.',
  })
  .input(
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(FilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesUploadSessions = os
  .route({
    method: 'POST',
    path: '/files/upload_sessions',
    tags: ['Uploads (Chunked)'],
    summary: 'Create upload session',
    description: 'Creates an upload session for a new file.',
    successStatus: 201,
    successDescription: 'Returns a new upload session.',
  })
  .input(
    type({
      folder_id: type('string').describe('The ID of the folder to upload the new file to.'),
      file_size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The total number of bytes of the file to be uploaded.'),
      file_name: type('string').describe('The name of new file.'),
    }),
  )
  .output(UploadSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdUploadSessions = os
  .route({
    method: 'POST',
    path: '/files/{file_id}/upload_sessions',
    tags: ['Uploads (Chunked)'],
    summary: 'Create upload session for existing file',
    description: 'Creates an upload session for an existing file.',
    successStatus: 201,
    successDescription: 'Returns a new upload session.',
  })
  .input(
    type({
      file_id: type('string'),
      file_size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The total number of bytes of the file to be uploaded.'),
      'file_name?': type('string').describe('The optional new name of new file.'),
    }),
  )
  .output(UploadSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesUploadSessionsUploadSessionId = os
  .route({
    method: 'GET',
    path: '/files/upload_sessions/{upload_session_id}',
    tags: ['Uploads (Chunked)'],
    summary: 'Get upload session',
    description:
      'Return information about an upload session.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions) endpoint.',
    successDescription: 'Returns an upload session object.',
  })
  .input(type({ upload_session_id: type('string') }))
  .output(UploadSessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFilesUploadSessionsUploadSessionId = os
  .route({
    method: 'PUT',
    path: '/files/upload_sessions/{upload_session_id}',
    tags: ['Uploads (Chunked)'],
    summary: 'Upload part of file',
    description:
      'Uploads a chunk of a file for an upload session.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
    successDescription:
      'Chunk has been uploaded successfully.\n\nThe response always includes `sha512`. It also includes\n`sha1` if the `Digest` header used `SHA-1`.',
  })
  .input(type({ upload_session_id: type('string') }))
  .output(UploadedPartSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesUploadSessionsUploadSessionId = os
  .route({
    method: 'DELETE',
    path: '/files/upload_sessions/{upload_session_id}',
    tags: ['Uploads (Chunked)'],
    summary: 'Remove upload session',
    description:
      'Abort an upload session and discard all data uploaded.\n\nThis cannot be reversed.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
    successStatus: 204,
    successDescription: 'A blank response is returned if the session was\nsuccessfully aborted.',
  })
  .input(type({ upload_session_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesUploadSessionsUploadSessionIdParts = os
  .route({
    method: 'GET',
    path: '/files/upload_sessions/{upload_session_id}/parts',
    tags: ['Uploads (Chunked)'],
    summary: 'List parts',
    description:
      'Return a list of the chunks uploaded to the upload session so far.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
    successDescription:
      "Returns a list of parts that have been uploaded.\n\nEach part includes the hash type used to upload it. Parts\nuploaded with a `SHA-512` `Digest` header don't include `sha1`.",
  })
  .input(
    type({
      upload_session_id: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(UploadPartsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesUploadSessionsUploadSessionIdPlan = os
  .route({
    method: 'POST',
    path: '/files/upload_sessions/{upload_session_id}/plan',
    tags: ['Uploads (Chunked)'],
    summary: 'Plan upload session',
    description:
      'Plan an upload session by checking which parts already exist on the server.\nThis endpoint allows clients to optimize uploads by skipping parts that\nhave already been uploaded (cache hits) and only uploading missing parts.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
    successDescription:
      'Returns information about which parts already exist (hits)\nand which parts need to be uploaded (misses).',
  })
  .input(
    type({
      upload_session_id: type('string'),
      parts: type(type(UploadPartPlanSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The list of parts to check for existence.'),
    }),
  )
  .output(UploadSessionPlanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesUploadSessionsUploadSessionIdCommit = os
  .route({
    method: 'POST',
    path: '/files/upload_sessions/{upload_session_id}/commit',
    tags: ['Uploads (Chunked)'],
    summary: 'Commit upload session',
    description:
      'Close an upload session and create a file from the uploaded chunks.\n\nThe actual endpoint URL is returned by the [`Create upload session`](https://developer.box.com/reference/post-files-upload-sessions)\nand [`Get upload session`](https://developer.box.com/reference/get-files-upload-sessions-id) endpoints.',
    successStatus: 201,
    successDescription: 'Returns the file object in a list.',
  })
  .input(
    type({
      upload_session_id: type('string'),
      parts: type(UploadPartSchema)
        .array()
        .describe(
          'The list details for the uploaded parts.\n\nEach entry can include `sha1` or `sha512`. Include `sha512`\non every entry or on none of them. A request where only\nsome entries include `sha512` is rejected.\n\nInclude parts that the server already has, returned as\n`hits` by the [`Plan upload session`](https://developer.box.com/reference/post-files-upload-sessions-id-plan)\nendpoint. Use the `part_id`, `offset`, and `size` from the\nplan response. If the other entries include `sha512`,\ninclude the `sha512` value from the plan response.\nOtherwise, leave the hash out of these entries.',
        ),
    }),
  )
  .output(FilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdCopy = os
  .route({
    method: 'POST',
    path: '/files/{file_id}/copy',
    tags: ['Files'],
    summary: 'Copy file',
    description: 'Creates a copy of a file.',
    successStatus: 201,
    successDescription:
      'Returns a new file object representing the copied file.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
  })
  .input(
    type({
      file_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'An optional new name for the copied file.\n\nThere are some restrictions to the file name. Names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), and protected names like `.` and `..` are\nautomatically sanitized by removing the non-allowed\ncharacters.',
        ),
      'version?': type('string').describe('An optional ID of the specific file version to copy.'),
      parent: type({
        id: type('string').describe('The ID of folder to copy the file to.'),
      }).describe('The destination folder to copy the file to.'),
    }),
  )
  .output(FileFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdThumbnailExtension = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/thumbnail.{extension}',
    tags: ['Files'],
    summary: 'Get file thumbnail',
    description:
      'Retrieves a thumbnail, or smaller image representation, of a file.\n\nSizes of `32x32`,`64x64`, `128x128`, and `256x256` can be returned in\nthe `.png` format and sizes of `32x32`, `160x160`, and `320x320`\ncan be returned in the `.jpg` format.\n\nThumbnails can be generated for the image and video file formats listed\n[found on our community site][1].\n\n[1]: https://community.box.com/t5/Migrating-and-Previewing-Content/File-Types-and-Fonts-Supported-in-Box-Content-Preview/ta-p/327',
    successDescription:
      'When a thumbnail can be created the thumbnail data will be\nreturned in the body of the response.',
  })
  .input(
    type({
      file_id: type('string'),
      extension: type("'png' | 'jpg'"),
      'min_height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 32 & number.integer <= 320'),
      'min_width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 32 & number.integer <= 320'),
      'max_height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 32 & number.integer <= 320'),
      'max_width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 32 & number.integer <= 320'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdCollaborations = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/collaborations',
    tags: ['Collaborations (List)'],
    summary: 'List file collaborations',
    description:
      'Retrieves a list of pending and active collaborations for a\nfile. This returns all the users that have access to the file\nor have been invited to the file.',
    successDescription:
      'Returns a collection of collaboration objects. If there are no\ncollaborations on this file an empty collection will be returned.\n\nThis list includes pending collaborations, for which the `status`\nis set to `pending`, indicating invitations that have been sent but not\nyet accepted.',
  })
  .input(
    type({
      file_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': type('string'),
    }),
  )
  .output(CollaborationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdComments = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/comments',
    tags: ['Comments'],
    summary: 'List file comments',
    description: 'Retrieves a list of comments for a file.',
    successDescription:
      'Returns a collection of comment objects. If there are no\ncomments on this file an empty collection will be returned.',
  })
  .input(
    type({
      file_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(CommentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdTasks = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/tasks',
    tags: ['Tasks'],
    summary: 'List tasks on file',
    description:
      'Retrieves a list of all the tasks for a file. This\nendpoint does not support pagination.',
    successDescription:
      'Returns a list of tasks on a file.\n\nIf there are no tasks on this file an empty collection is returned\ninstead.',
  })
  .input(type({ file_id: type('string') }))
  .output(TasksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdTrash = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/trash',
    tags: ['Trashed files'],
    summary: 'Get trashed file',
    description:
      'Retrieves a file that has been moved to the trash.\n\nPlease note that only if the file itself has been moved to the\ntrash can it be retrieved with this API call. If instead one of\nits parent folders was moved to the trash, only that folder\ncan be inspected using the\n[`GET /folders/:id/trash`](https://developer.box.com/reference/get-folders-id-trash) API.\n\nTo list all items that have been moved to the trash, please\nuse the [`GET /folders/trash/items`](https://developer.box.com/reference/get-folders-trash-items/)\nAPI.',
    successDescription:
      'Returns the file that was trashed,\nincluding information about when the it\nwas moved to the trash.',
  })
  .input(
    type({
      file_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(TrashFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileIdTrash = os
  .route({
    method: 'DELETE',
    path: '/files/{file_id}/trash',
    tags: ['Trashed files'],
    summary: 'Permanently remove file',
    description: 'Permanently deletes a file that is in the trash.\nThis action cannot be undone.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the file was\npermanently deleted.',
  })
  .input(type({ file_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdVersions = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/versions',
    tags: ['File versions'],
    summary: 'List all file versions',
    description:
      'Retrieve a list of the past versions for a file.\n\nVersions are only tracked by Box users with premium accounts. To fetch the ID\nof the current version of a file, use the `GET /file/:id` API.',
    successDescription: 'Returns an array of past versions for this file.',
  })
  .input(
    type({
      file_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(FileVersionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdVersionsFileVersionId = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/versions/{file_version_id}',
    tags: ['File versions'],
    summary: 'Get file version',
    description:
      'Retrieve a specific version of a file.\n\nVersions are only tracked for Box users with premium accounts.',
    successDescription:
      'Returns a specific version of a file.\n\nNot all available fields are returned by default. Use the\n[fields](#parameter-fields) query parameter to explicitly request\nany specific fields.',
  })
  .input(
    type({
      file_id: type('string'),
      file_version_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(FileVersionFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFilesFileIdVersionsFileVersionId = os
  .route({
    method: 'PUT',
    path: '/files/{file_id}/versions/{file_version_id}',
    tags: ['File versions'],
    summary: 'Restore file version',
    description:
      "Restores a specific version of a file after it was deleted.\nDon't use this endpoint to restore Box Notes,\nas it works with file formats such as PDF, DOC,\nPPTX or similar.",
    successDescription: 'Returns a restored file version object.',
  })
  .input(
    type({
      file_id: type('string'),
      file_version_id: type('string'),
      'trashed_at?': type('string | null').describe(
        'Set this to `null` to clear\nthe date and restore the file.',
      ),
    }),
  )
  .output(FileVersionFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileIdVersionsFileVersionId = os
  .route({
    method: 'DELETE',
    path: '/files/{file_id}/versions/{file_version_id}',
    tags: ['File versions'],
    summary: 'Remove file version',
    description:
      'Move a file version to the trash.\n\nVersions are only tracked for Box users with premium accounts.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the file has been successfully\ndeleted.',
  })
  .input(type({ file_id: type('string'), file_version_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdVersionsCurrent = os
  .route({
    method: 'POST',
    path: '/files/{file_id}/versions/current',
    tags: ['File versions'],
    summary: 'Promote file version',
    description:
      "Promote a specific version of a file.\n\nIf previous versions exist, this method can be used to\npromote one of the older versions to the top of the version history.\n\nThis creates a new copy of the old version and puts it at the\ntop of the versions history. The file will have the exact same contents\nas the older version, with the same hash digest, `etag`, and\nname as the original.\n\nOther properties such as comments do not get updated to their\nformer values.\n\nDon't use this endpoint to restore Box Notes,\nas it works with file formats such as PDF, DOC,\nPPTX or similar.",
    successStatus: 201,
    successDescription: 'Returns a newly created file version object.',
  })
  .input(
    type({
      file_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'id?': type('string').describe('The file version ID.'),
      'type?': type("'file_version'").describe('The type to promote.'),
    }),
  )
  .output(FileVersionFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdMetadata = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/metadata',
    tags: ['Metadata instances (Files)'],
    summary: 'List metadata instances on file',
    description: 'Retrieves all metadata for a given file.',
    successDescription:
      'Returns all the metadata associated with a file.\n\nThis API does not support pagination and will therefore always return\nall of the metadata associated to the file.',
  })
  .input(type({ file_id: type('string'), 'view?': type('string') }))
  .output(MetadatasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    tags: ['Classifications on files'],
    summary: 'Get classification on file',
    description:
      'Retrieves the classification metadata instance that\nhas been applied to a file.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
    successDescription:
      'Returns an instance of the `securityClassification` metadata\ntemplate, which contains a `Box__Security__Classification__Key`\nfield that lists all the classifications available to this\nenterprise.',
  })
  .input(type({ file_id: type('string') }))
  .output(ClassificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo = os
  .route({
    method: 'POST',
    path: '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    tags: ['Classifications on files'],
    summary: 'Add classification to file',
    description:
      'Adds a classification to a file by specifying the label of the\nclassification to add.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
    successStatus: 201,
    successDescription:
      'Returns the classification template instance\nthat was applied to the file.',
  })
  .input(
    type({
      file_id: type('string'),
      'Box__Security__Classification__Key?': type('string').describe(
        'The name of the classification to apply to this file.\n\nTo list the available classifications in an enterprise,\nuse the classification API to retrieve the\n[classification template](https://developer.box.com/reference/get-metadata-templates-enterprise-securityClassification-6VMVochwUWo-schema)\nwhich lists all available classification keys.',
      ),
    }),
  )
  .output(ClassificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo = os
  .route({
    method: 'PUT',
    path: '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    tags: ['Classifications on files'],
    summary: 'Update classification on file',
    description:
      'Updates a classification on a file.\n\nThe classification can only be updated if a classification has already been\napplied to the file before. When editing classifications, only values are\ndefined for the enterprise will be accepted.',
    successDescription: 'Returns the updated classification metadata template instance.',
  })
  .input(type({ file_id: type('string') }))
  .output(ClassificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileIdMetadataEnterpriseSecurityClassification6VMVochwUWo = os
  .route({
    method: 'DELETE',
    path: '/files/{file_id}/metadata/enterprise/securityClassification-6VMVochwUWo',
    tags: ['Classifications on files'],
    summary: 'Remove classification from file',
    description:
      'Removes any classifications from a file.\n\nThis API can also be called by including the enterprise ID in the\nURL explicitly, for example\n`/files/:id//enterprise_12345/securityClassification-6VMVochwUWo`.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the classification is\nsuccessfully deleted.',
  })
  .input(type({ file_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdMetadataScopeTemplateKey = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/metadata/{scope}/{template_key}',
    tags: ['Metadata instances (Files)'],
    summary: 'Get metadata instance on file',
    description: 'Retrieves the instance of a metadata template that has been applied to a\nfile.',
    successStatus: 201,
    successDescription:
      'An instance of the metadata template that includes\nadditional "key:value" pairs defined by the user or\nan application.',
  })
  .input(
    type({
      file_id: type('string'),
      scope: type("'global' | 'enterprise'"),
      template_key: type('string'),
      'view?': type('string'),
    }),
  )
  .output(MetadataFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdMetadataScopeTemplateKey = os
  .route({
    method: 'POST',
    path: '/files/{file_id}/metadata/{scope}/{template_key}',
    tags: ['Metadata instances (Files)'],
    summary: 'Create metadata instance on file',
    description:
      'Applies an instance of a metadata template to a file.\n\nIn most cases only values that are present in the metadata template\nwill be accepted, except for the `global.properties` template which accepts\nany key-value pair.',
    successStatus: 201,
    successDescription:
      'Returns the instance of the template that was applied to the file,\nincluding the data that was applied to the template.',
  })
  .input(
    type({
      file_id: type('string'),
      scope: type("'global' | 'enterprise'"),
      template_key: type('string'),
    }),
  )
  .output(MetadataFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFilesFileIdMetadataScopeTemplateKey = os
  .route({
    method: 'PUT',
    path: '/files/{file_id}/metadata/{scope}/{template_key}',
    tags: ['Metadata instances (Files)'],
    summary: 'Update metadata instance on file',
    description:
      'Updates a piece of metadata on a file.\n\nThe metadata instance can only be updated if the template has already been\napplied to the file before. When editing metadata, only values that match\nthe metadata template schema will be accepted.\n\nThe update is applied atomically. If any errors occur during the\napplication of the operations, the metadata instance will not be changed.',
    successDescription:
      'Returns the updated metadata template instance, with the\ncustom template data included.',
  })
  .input(
    type({
      file_id: type('string'),
      scope: type("'global' | 'enterprise'"),
      template_key: type('string'),
    }),
  )
  .output(MetadataFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileIdMetadataScopeTemplateKey = os
  .route({
    method: 'DELETE',
    path: '/files/{file_id}/metadata/{scope}/{template_key}',
    tags: ['Metadata instances (Files)'],
    summary: 'Remove metadata instance from file',
    description: 'Deletes a piece of file metadata.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the metadata is\nsuccessfully deleted.',
  })
  .input(
    type({
      file_id: type('string'),
      scope: type("'global' | 'enterprise'"),
      template_key: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdMetadataGlobalBoxSkillsCards = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/metadata/global/boxSkillsCards',
    tags: ['Skills'],
    summary: 'List Box Skill cards on file',
    description: 'List the Box Skills metadata cards that are attached to a file.',
    successDescription:
      'Returns all the metadata associated with a file.\n\nThis API does not support pagination and will therefore always return\nall of the metadata associated to the file.',
  })
  .input(type({ file_id: type('string') }))
  .output(SkillCardsMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdMetadataGlobalBoxSkillsCards = os
  .route({
    method: 'POST',
    path: '/files/{file_id}/metadata/global/boxSkillsCards',
    tags: ['Skills'],
    summary: 'Create Box Skill cards on file',
    description: 'Applies one or more Box Skills metadata cards to a file.',
    successStatus: 201,
    successDescription:
      'Returns the instance of the template that was applied to the file,\nincluding the data that was applied to the template.',
  })
  .input(
    type({
      file_id: type('string'),
      cards: type(SkillCardSchema)
        .array()
        .describe('A list of Box Skill cards to apply to this file.'),
    }),
  )
  .output(SkillCardsMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFilesFileIdMetadataGlobalBoxSkillsCards = os
  .route({
    method: 'PUT',
    path: '/files/{file_id}/metadata/global/boxSkillsCards',
    tags: ['Skills'],
    summary: 'Update Box Skill cards on file',
    description: 'Updates one or more Box Skills metadata cards to a file.',
    successDescription:
      'Returns the updated metadata template, with the\ncustom template data included.',
  })
  .input(type({ file_id: type('string') }))
  .output(SkillCardsMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileIdMetadataGlobalBoxSkillsCards = os
  .route({
    method: 'DELETE',
    path: '/files/{file_id}/metadata/global/boxSkillsCards',
    tags: ['Skills'],
    summary: 'Remove Box Skill cards from file',
    description: 'Removes any Box Skills cards metadata from a file.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the cards are\nsuccessfully deleted.',
  })
  .input(type({ file_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdWatermark = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/watermark',
    tags: ['Watermarks (Files)'],
    summary: 'Get watermark on file',
    description: 'Retrieve the watermark for a file.',
    successDescription:
      'Returns an object containing information about the\nwatermark associated for to this file.',
  })
  .input(type({ file_id: type('string') }))
  .output(WatermarkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFilesFileIdWatermark = os
  .route({
    method: 'PUT',
    path: '/files/{file_id}/watermark',
    tags: ['Watermarks (Files)'],
    summary: 'Apply watermark to file',
    description: 'Applies or update a watermark on a file.',
    successDescription:
      'Returns an updated watermark if a watermark already\nexisted on this file.',
  })
  .input(
    type({
      file_id: type('string'),
      watermark: type({
        imprint: type("'default'").describe(
          'The type of watermark to apply.\n\nCurrently only supports one option.',
        ),
      }).describe('The watermark to imprint on the file.'),
    }),
  )
  .output(WatermarkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileIdWatermark = os
  .route({
    method: 'DELETE',
    path: '/files/{file_id}/watermark',
    tags: ['Watermarks (Files)'],
    summary: 'Remove watermark from file',
    description: 'Removes the watermark from a file.',
    successStatus: 204,
    successDescription: 'Removes the watermark and returns an empty response.',
  })
  .input(type({ file_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdGetSharedLink = os
  .route({
    method: 'GET',
    path: '/files/{file_id}#get_shared_link',
    tags: ['Shared links (Files)'],
    summary: 'Get shared link for file',
    description: 'Gets the information for a shared link on a file.',
    successDescription:
      'Returns the base representation of a file with the\nadditional shared link information.',
  })
  .input(type({ file_id: type('string'), fields: type('string') }))
  .output(FileFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFilesFileIdAddSharedLink = os
  .route({
    method: 'PUT',
    path: '/files/{file_id}#add_shared_link',
    tags: ['Shared links (Files)'],
    summary: 'Add shared link to file',
    description: 'Adds a shared link to a file.',
    successDescription:
      'Returns the base representation of a file with a new shared\nlink attached.',
  })
  .input(
    type({
      file_id: type('string'),
      fields: type('string'),
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string | null').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
          'can_edit?': type('boolean').describe(
            'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
          ),
        }),
        'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
          type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
        ),
      }).describe(
        'The settings for the shared link to create on the file.\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
      ),
    }),
  )
  .output(FileFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFilesFileIdUpdateSharedLink = os
  .route({
    method: 'PUT',
    path: '/files/{file_id}#update_shared_link',
    tags: ['Shared links (Files)'],
    summary: 'Update shared link on file',
    description: 'Updates a shared link on a file.',
    successDescription:
      'Returns a basic representation of the file, with the updated shared\nlink attached.',
  })
  .input(
    type({
      file_id: type('string'),
      fields: type('string'),
      'shared_link?': type({
        'access?': type("'open' | 'company' | 'collaborators'").describe(
          'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
        ),
        'password?': type('string | null').describe(
          'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
        ),
        'vanity_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .describe(
            'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
          ),
        'unshared_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
        ),
        'permissions?': type({
          'can_download?': type('boolean').describe(
            'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
          ),
          'can_preview?': type('boolean').describe(
            'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
          ),
          'can_edit?': type('boolean').describe(
            'If the shared link allows for editing of files.\nThis can only be set when `access` is set to\n`open` or `company`.\nThis value can only be `true` is `can_download` is\nalso `true`.',
          ),
        }),
        'one_time_passcode?': type(SharedLinkOtpWritableSchema).and(
          type('unknown').describe('One-time-passcode (OTP) settings for the shared link.'),
        ),
      }).describe('The settings for the shared link to update.'),
    }),
  )
  .output(FileFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFilesFileIdRemoveSharedLink = os
  .route({
    method: 'PUT',
    path: '/files/{file_id}#remove_shared_link',
    tags: ['Shared links (Files)'],
    summary: 'Remove shared link from file',
    description: 'Removes a shared link from a file.',
    successDescription: 'Returns a basic representation of a file, with the shared link removed.',
  })
  .input(
    type({
      file_id: type('string'),
      fields: type('string'),
      'shared_link?': type(type({}))
        .or('null')
        .describe('By setting this value to `null`, the shared link\nis removed from the file.'),
    }),
  )
  .output(FileFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
