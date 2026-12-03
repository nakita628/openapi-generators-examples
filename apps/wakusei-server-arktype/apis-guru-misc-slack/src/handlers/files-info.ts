import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsCommentsSchema,
  ObjsFileSchema,
  ObjsPagingSchema,
  ObjsResponseMetadataSchema,
} from '../components'

export const getFilesInfo = os
  .route({
    method: 'GET',
    path: '/files.info',
    tags: ['files'],
    description: 'Gets information about a file.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      'token?': type('string'),
      'file?': type('string'),
      'count?': type('string'),
      'page?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
    }),
  )
  .output(
    type({
      comments: ObjsCommentsSchema,
      'content_html?': 'unknown | null',
      'editor?': DefsUserIdSchema,
      file: ObjsFileSchema,
      ok: DefsOkTrueSchema,
      'paging?': ObjsPagingSchema,
      'response_metadata?': ObjsResponseMetadataSchema,
      '+': 'reject',
    }).describe('Schema for successful response from files.info method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
