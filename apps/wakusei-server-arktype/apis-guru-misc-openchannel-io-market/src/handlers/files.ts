import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFiles = os
  .route({
    method: 'GET',
    path: '/files',
    tags: ['files : Upload files '],
    summary: 'Returns a paginated list of files',
  })
  .input(
    type({
      'query?': type('string'),
      'sort?': type('string'),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'isPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hash?': type('string'),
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
  .input(type({ fileIdOrUrl: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesDownload = os
  .route({
    method: 'GET',
    path: '/files/download',
    tags: ['files : Upload files '],
    summary: 'A signed URL for downloading a private file can be returned by providing the fileId.',
  })
  .input(
    type({
      fileId: type('string'),
      'validSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      url: type('string'),
      'isPrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
