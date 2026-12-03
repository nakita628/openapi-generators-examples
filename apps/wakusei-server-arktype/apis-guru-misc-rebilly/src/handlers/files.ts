import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'q?': type('string'),
      'expand?': type('string'),
      'fields?': type('string'),
      'sort?': type('unknown').pipe(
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
  .output(type(FileSchema).array())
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
  .input(type(FileCreateFromInlineSchema).or(FileCreateFromUrlSchema))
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
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      '_links?': type(
        type(
          type(type(type(SelfLinkSchema).or(FileDownloadLinkSchema)).or(SignedLinkLinkSchema)).or(
            PermalinkLinkSchema,
          ),
        ).array(),
      )
        .and(type('unknown[] >= 3'))
        .describe('The links related to resource.'),
      'createdTime?': ServerTimestampSchema.describe('The upload date/time.'),
      'description?': type('string').describe('The File description.'),
      'extension?': type('string').describe('The File extension.'),
      'height?': type('number.integer').describe('Image height, applicable to images only.'),
      'isPublic?': type('boolean').describe(
        'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
      ),
      'mime?': type(
        "'image/png' | 'image/jpeg' | 'image/gif' | 'application/pdf' | 'audio/mpeg'",
      ).describe('The mime type.'),
      'name?': type('string').describe('Original File name.'),
      'sha1?': type('string').describe('Hash sum of the file.'),
      'size?': type('number.integer').describe('The File size in bytes.'),
      'tags?': type('string[]').describe('The tags list.'),
      'updatedTime?': ServerTimestampSchema.describe('The latest update date/time.'),
      'width?': type('number.integer').describe('Image width, applicable to images only.'),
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
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'imageSize?': type('string').and(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/),
    }),
  )
  .output(type('string'))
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      extension: type("'.png' | '.jpg' | '.gif'"),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
