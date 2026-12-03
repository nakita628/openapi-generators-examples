import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BookmarkIdSchema,
  CursorSchema,
  ListIdSchema,
  ListSchema,
  PaginatedBookmarksSchema,
} from '../components'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure.output(z.object({ lists: z.array(ListSchema) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLists: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(100),
        description: z.string().min(0).max(500).exactOptional(),
        icon: z.string(),
        type: z.enum(['manual', 'smart']).default('manual').exactOptional(),
        query: z.string().min(1).exactOptional(),
        parentId: z.string().nullable().exactOptional(),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListId: t.procedure
    .input(z.object({ listId: ListIdSchema }))
    .output(ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListId: t.procedure.input(z.object({ listId: ListIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchListsListId: t.procedure
    .input(
      z.object({
        listId: ListIdSchema,
        name: z.string().min(1).max(100).exactOptional(),
        description: z.string().min(0).max(500).nullable().exactOptional(),
        icon: z.string().exactOptional(),
        parentId: z.string().nullable().exactOptional(),
        query: z.string().min(1).exactOptional(),
        public: z.boolean().exactOptional(),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdBookmarks: t.procedure
    .input(
      z.object({
        listId: ListIdSchema,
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
  putListsListIdBookmarksBookmarkId: t.procedure
    .input(z.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListIdBookmarksBookmarkId: t.procedure
    .input(z.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
