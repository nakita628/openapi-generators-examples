import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      token: z.string().exactOptional(),
      file: z.string().exactOptional(),
      count: z.string().exactOptional(),
      page: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({
        comments: ObjsCommentsSchema,
        content_html: z.any().nullable().exactOptional(),
        editor: DefsUserIdSchema.exactOptional(),
        file: ObjsFileSchema,
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema.exactOptional(),
        response_metadata: ObjsResponseMetadataSchema.exactOptional(),
      })
      .meta({ description: 'Schema for successful response from files.info method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
