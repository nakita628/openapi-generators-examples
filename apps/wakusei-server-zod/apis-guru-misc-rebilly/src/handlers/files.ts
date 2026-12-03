import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      q: z.string().exactOptional(),
      expand: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(FileSchema))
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
  .input(z.xor([FileCreateFromInlineSchema, FileCreateFromUrlSchema]))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _links: z
        .array(
          z.union([
            SelfLinkSchema,
            FileDownloadLinkSchema,
            SignedLinkLinkSchema,
            PermalinkLinkSchema,
          ]),
        )
        .min(3)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      createdTime: ServerTimestampSchema.meta({
        description: 'The upload date/time.',
      }).exactOptional(),
      description: z.string().meta({ description: 'The File description.' }).exactOptional(),
      extension: z.string().meta({ description: 'The File extension.' }).exactOptional(),
      height: z
        .int()
        .meta({ description: 'Image height, applicable to images only.', readOnly: true })
        .exactOptional(),
      isPublic: z
        .boolean()
        .meta({
          description:
            'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
        })
        .exactOptional(),
      mime: z
        .enum(['image/png', 'image/jpeg', 'image/gif', 'application/pdf', 'audio/mpeg'])
        .meta({ description: 'The mime type.', readOnly: true })
        .exactOptional(),
      name: z.string().meta({ description: 'Original File name.' }).exactOptional(),
      sha1: z
        .string()
        .meta({ description: 'Hash sum of the file.', readOnly: true })
        .exactOptional(),
      size: z
        .int()
        .meta({ description: 'The File size in bytes.', readOnly: true })
        .exactOptional(),
      tags: z.array(z.string()).meta({ description: 'The tags list.' }).exactOptional(),
      updatedTime: ServerTimestampSchema.meta({
        description: 'The latest update date/time.',
      }).exactOptional(),
      width: z
        .int()
        .meta({ description: 'Image width, applicable to images only.', readOnly: true })
        .exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      imageSize: z
        .string()
        .regex(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/)
        .meta({ examples: ['700x700'] })
        .exactOptional(),
    }),
  )
  .output(z.string().meta({ readOnly: true }))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      extension: z.enum(['.png', '.jpg', '.gif']),
    }),
  )
  .output(z.string().meta({ readOnly: true }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
