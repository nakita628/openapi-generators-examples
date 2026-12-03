import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CursorSchema, PaginatedBookmarksSchema, TagIdSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      v.object({
        nameContains: v.optional(v.string()),
        sort: v.optional(v.picklist(['name', 'usage', 'relevance']), 'usage'),
        attachedBy: v.optional(v.picklist(['ai', 'human', 'none'])),
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(
      v.object({
        tags: v.array(TagSchema),
        nextCursor: v.pipe(
          v.nullable(v.string()),
          v.description('Cursor for the next page, or null if no more results.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({ id: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagId: t.procedure
    .input(v.object({ tagId: TagIdSchema }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagId: t.procedure.input(v.object({ tagId: TagIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTagsTagId: t.procedure
    .input(v.object({ tagId: TagIdSchema, name: v.optional(v.string()) }))
    .output(v.object({ id: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagIdBookmarks: t.procedure
    .input(
      v.object({
        tagId: TagIdSchema,
        sortOrder: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description("Sort order by creation date. Defaults to 'desc'."),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.description('Maximum number of items to return per page.')),
        ),
        cursor: v.optional(CursorSchema),
        includeContent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
      }),
    )
    .output(PaginatedBookmarksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
