import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFiles = os
  .route({
    method: 'GET',
    path: '/files',
    tags: ['files : Upload files '],
    summary: 'Returns a paginated list of files',
  })
  .input(
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.string()),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(
    v.object({
      isPrivate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hash: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesByIdOrUrl = os
  .route({
    method: 'GET',
    path: '/files/byIdOrUrl',
    tags: ['files : Upload files '],
    summary: 'Get the details for a file.',
  })
  .input(v.object({ fileIdOrUrl: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesDownload = os
  .route({
    method: 'GET',
    path: '/files/download',
    tags: ['files : Upload files '],
    summary: 'A signed URL for downloading a private file can be returned by providing the fileId.',
  })
  .input(
    v.object({
      fileId: v.string(),
      validSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(
    v.object({
      url: v.string(),
      isPrivate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
