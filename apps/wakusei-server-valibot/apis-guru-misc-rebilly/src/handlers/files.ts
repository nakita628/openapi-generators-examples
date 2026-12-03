import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FileCreateFromInlineSchema,
  FileCreateFromUrlSchema,
  FileDownloadLinkSchema,
  FileSchema,
  PermalinkLinkSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  SignedLinkLinkSchema,
} from '../components'

export const getFiles = os
  .route({
    method: 'GET',
    path: '/files',
    tags: ['Files'],
    summary: 'Retrieve a list of files',
    description: 'Retrieve a list of files.\n',
    successDescription: 'A list of Files was retrieved successfully.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(v.string()),
      q: v.optional(v.string()),
      expand: v.optional(v.string()),
      fields: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(FileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFiles = os
  .route({
    method: 'POST',
    path: '/files',
    tags: ['Files'],
    summary: 'Create a file',
    description:
      'Additionally, a file can be sent with:.\n - multipart/form-data POST request: in this case all property names are the same as the JSON ones (`file` is an uploaded file)\n - file body request: the file body is sent as the request body, with the appropriate `Content-Type`. No additional\n properties can be set along the request data\n\nThe following file types only are allowed:\n - jpg\n - png\n - gif\n - pdf\n - mp3\n\n\nIf using a Publishable Api Key, only private files can be created. The files can later on be modified or used using\n a secret API key.\n',
    successStatus: 201,
    successDescription: 'File was created.',
  })
  .input(v.union([FileCreateFromInlineSchema, FileCreateFromUrlSchema]))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesId = os
  .route({
    method: 'GET',
    path: '/files/{id}',
    tags: ['Files'],
    summary: 'Retrieve a File Record',
    description: 'Retrieve a File with specified identifier string.\n',
    successDescription: 'File was retrieved successfully.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFilesId = os
  .route({
    method: 'PUT',
    path: '/files/{id}',
    tags: ['Files'],
    summary: 'Update the File with predefined ID',
    description:
      'Update the File with predefined ID. Note that file can be uploaded with POST. only.\n',
    successDescription: 'File was updated.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      _links: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.union([
                SelfLinkSchema,
                FileDownloadLinkSchema,
                SignedLinkLinkSchema,
                PermalinkLinkSchema,
              ]),
            ),
            v.minLength(3),
          ),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      createdTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('The upload date/time.')),
      ),
      description: v.optional(v.pipe(v.string(), v.description('The File description.'))),
      extension: v.optional(v.pipe(v.string(), v.description('The File extension.'))),
      height: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Image height, applicable to images only.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      isPublic: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
          ),
        ),
      ),
      mime: v.optional(
        v.pipe(
          v.picklist(['image/png', 'image/jpeg', 'image/gif', 'application/pdf', 'audio/mpeg']),
          v.description('The mime type.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Original File name.'))),
      sha1: v.optional(
        v.pipe(v.string(), v.description('Hash sum of the file.'), v.metadata({ readOnly: true })),
      ),
      size: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The File size in bytes.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      tags: v.optional(v.pipe(v.array(v.string()), v.description('The tags list.'))),
      updatedTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('The latest update date/time.')),
      ),
      width: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Image width, applicable to images only.'),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesId = os
  .route({
    method: 'DELETE',
    path: '/files/{id}',
    tags: ['Files'],
    summary: 'Delete a File',
    description: 'Delete the File with predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'File was deleted.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesIdDownload = os
  .route({
    method: 'GET',
    path: '/files/{id}/download',
    tags: ['Files'],
    summary: 'Download a file',
    description: 'Download a file.\n',
    successDescription: 'The file was retrieved successfully.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      imageSize: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/)),
          v.metadata({ examples: ['700x700'] }),
        ),
      ),
    }),
  )
  .output(v.pipe(v.string(), v.metadata({ readOnly: true })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesIdDownloadExtension = os
  .route({
    method: 'GET',
    path: '/files/{id}/download{extension}',
    tags: ['Files'],
    summary: 'Download image in specific format',
    description: 'Download image in specific format. Images are converted server-side.\n',
    successDescription: 'The file was retrieved successfully.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      extension: v.picklist(['.png', '.jpg', '.gif']),
    }),
  )
  .output(v.pipe(v.string(), v.metadata({ readOnly: true })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
