import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsCommentsSchema,
  ObjsFileSchema,
  ObjsPagingSchema,
  ObjsResponseMetadataSchema,
} from '../components'

const t = initTRPC.create()

export const filesInfoRouter = t.router({
  getFilesInfo: t.procedure
    .input(
      v.partial(
        v.object({
          token: v.string(),
          file: v.string(),
          count: v.string(),
          page: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
