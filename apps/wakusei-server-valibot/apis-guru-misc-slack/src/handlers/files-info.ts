import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      token: v.optional(v.string()),
      file: v.optional(v.string()),
      count: v.optional(v.string()),
      page: v.optional(v.string()),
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
      cursor: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({
        comments: ObjsCommentsSchema,
        content_html: v.optional(v.nullable(v.any())),
        editor: v.optional(DefsUserIdSchema),
        file: ObjsFileSchema,
        ok: DefsOkTrueSchema,
        paging: v.optional(ObjsPagingSchema),
        response_metadata: v.optional(ObjsResponseMetadataSchema),
      }),
      v.description('Schema for successful response from files.info method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
