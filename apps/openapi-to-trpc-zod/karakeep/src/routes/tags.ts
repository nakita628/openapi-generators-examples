import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CursorSchema, PaginatedBookmarksSchema, TagIdSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      z.object({
        nameContains: z.string().exactOptional(),
        sort: z.enum(['name', 'usage', 'relevance']).default('usage').exactOptional(),
        attachedBy: z.enum(['ai', 'human', 'none']).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z.int().min(1).exactOptional(),
      }),
    )
    .output(
      z.object({
        tags: z.array(TagSchema),
        nextCursor: z
          .string()
          .nullable()
          .meta({ description: 'Cursor for the next page, or null if no more results.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({ id: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagId: t.procedure
    .input(z.object({ tagId: TagIdSchema }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagId: t.procedure.input(z.object({ tagId: TagIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTagsTagId: t.procedure
    .input(z.object({ tagId: TagIdSchema, name: z.string().exactOptional() }))
    .output(z.object({ id: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagIdBookmarks: t.procedure
    .input(
      z.object({
        tagId: TagIdSchema,
        sortOrder: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: "Sort order by creation date. Defaults to 'desc'." })
          .exactOptional(),
        limit: z
          .number()
          .meta({ description: 'Maximum number of items to return per page.' })
          .exactOptional(),
        cursor: CursorSchema.exactOptional(),
        includeContent: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          })
          .exactOptional(),
      }),
    )
    .output(PaginatedBookmarksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
