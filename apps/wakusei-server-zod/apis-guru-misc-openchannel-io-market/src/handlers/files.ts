import { os } from '@orpc/server'
import * as z from 'zod'

export const getFiles = os
  .route({
    method: 'GET',
    path: '/files',
    tags: ['files : Upload files '],
    summary: 'Returns a paginated list of files',
  })
  .input(
    z.object({
      query: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFiles = os
  .route({
    method: 'POST',
    path: '/files',
    tags: ['files : Upload files '],
    summary: 'Uploads a file.',
    description:
      '- WARNING: File URLs or fileIds must be stored somewhere within the customData field for an app, review, developer or user. Unused files will be removed after a few days. \n- This method is called on behalf of a developer.\n',
    successStatus: 201,
  })
  .input(z.object({ isPrivate: z.stringbool().exactOptional(), hash: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesByIdOrUrl = os
  .route({
    method: 'GET',
    path: '/files/byIdOrUrl',
    tags: ['files : Upload files '],
    summary: 'Get the details for a file.',
  })
  .input(z.object({ fileIdOrUrl: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesDownload = os
  .route({
    method: 'GET',
    path: '/files/download',
    tags: ['files : Upload files '],
    summary: 'A signed URL for downloading a private file can be returned by providing the fileId.',
  })
  .input(
    z.object({
      fileId: z.string(),
      validSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesUrl = os
  .route({
    method: 'POST',
    path: '/files/url',
    tags: ['files : Upload files '],
    summary: 'Uploads a file from a URL',
    description:
      '- WARNING: File URLs or fileIds must be stored somewhere within the customData field for an app, review, developer or user. Unused files will be removed after a few days.\n- This method is called on behalf of a developer.\n',
    successStatus: 201,
  })
  .input(z.object({ url: z.string(), isPrivate: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
