import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BookmarkIdSchema,
  CursorSchema,
  ListIdSchema,
  ListSchema,
  PaginatedBookmarksSchema,
} from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure.output(v.object({ lists: v.array(ListSchema) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLists: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
        icon: v.string(),
        type: v.optional(v.picklist(['manual', 'smart']), 'manual'),
        query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        parentId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListId: t.procedure
    .input(v.object({ listId: ListIdSchema }))
    .output(ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListId: t.procedure.input(v.object({ listId: ListIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchListsListId: t.procedure
    .input(
      v.object({
        listId: ListIdSchema,
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        description: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
        ),
        icon: v.optional(v.string()),
        parentId: v.optional(v.nullable(v.string())),
        query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        public: v.optional(v.boolean()),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdBookmarks: t.procedure
    .input(
      v.object({
        listId: ListIdSchema,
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
  putListsListIdBookmarksBookmarkId: t.procedure
    .input(v.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListIdBookmarksBookmarkId: t.procedure
    .input(v.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
