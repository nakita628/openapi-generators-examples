import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        token: z.string().exactOptional(),
        file: z.string().exactOptional(),
        count: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
