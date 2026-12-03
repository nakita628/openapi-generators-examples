import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BookmarkIdSchema,
  CursorSchema,
  ListIdSchema,
  ListSchema,
  PaginatedBookmarksSchema,
} from '../components'

export const getLists = os
  .route({
    method: 'GET',
    path: '/lists',
    tags: ['Lists'],
    summary: 'Get all lists',
    description:
      'Retrieve all bookmark lists for the authenticated user, including both manual and smart lists.',
    successDescription: 'All lists owned by or shared with the current user.',
  })
  .output(z.object({ lists: z.array(ListSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLists = os
  .route({
    method: 'POST',
    path: '/lists',
    tags: ['Lists'],
    summary: 'Create a new list',
    description:
      'Create a new bookmark list. Lists can be manual (bookmarks are added explicitly) or smart (bookmarks are matched automatically by a search query).',
    successStatus: 201,
    successDescription: 'The created list.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsListId = os
  .route({
    method: 'GET',
    path: '/lists/{listId}',
    tags: ['Lists'],
    summary: 'Get a single list',
    description: 'Retrieve a single list by its ID.',
    successDescription: 'The requested list.',
  })
  .input(z.object({ listId: ListIdSchema }))
  .output(ListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteListsListId = os
  .route({
    method: 'DELETE',
    path: '/lists/{listId}',
    tags: ['Lists'],
    summary: 'Delete a list',
    description: 'Delete a list. This removes the list only — bookmarks within it are not deleted.',
    successStatus: 204,
    successDescription: 'No content — the list was deleted successfully.',
  })
  .input(z.object({ listId: ListIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchListsListId = os
  .route({
    method: 'PATCH',
    path: '/lists/{listId}',
    tags: ['Lists'],
    summary: 'Update a list',
    description:
      'Partially update a list. Only the fields provided in the request body will be updated.',
    successDescription: 'The updated list.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsListIdBookmarks = os
  .route({
    method: 'GET',
    path: '/lists/{listId}/bookmarks',
    tags: ['Lists'],
    summary: 'Get bookmarks in a list',
    description:
      "Retrieve a paginated list of bookmarks within the specified list. For smart lists, bookmarks are computed from the list's query.",
    successDescription: 'A paginated list of bookmarks in the specified list.',
  })
  .input(
    z.object({
      listId: ListIdSchema,
      sortOrder: z
        .enum(['asc', 'desc'])
        .default('desc')
        .meta({ description: "Sort order by creation date. Defaults to 'desc'." })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Maximum number of items to return per page.' })
        .exactOptional(),
      cursor: CursorSchema.exactOptional(),
      includeContent: z
        .stringbool()
        .default(false)
        .meta({
          description:
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        })
        .exactOptional(),
    }),
  )
  .output(PaginatedBookmarksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsListIdBookmarksBookmarkId = os
  .route({
    method: 'PUT',
    path: '/lists/{listId}/bookmarks/{bookmarkId}',
    tags: ['Lists'],
    summary: 'Add a bookmark to a list',
    description:
      'Add a bookmark to a manual list. This operation is idempotent — adding an already-present bookmark has no effect.',
    successStatus: 204,
    successDescription: 'No content — the bookmark was added to the list successfully.',
  })
  .input(z.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteListsListIdBookmarksBookmarkId = os
  .route({
    method: 'DELETE',
    path: '/lists/{listId}/bookmarks/{bookmarkId}',
    tags: ['Lists'],
    summary: 'Remove a bookmark from a list',
    description: 'Remove a bookmark from a manual list.',
    successStatus: 204,
    successDescription: 'No content — the bookmark was removed from the list successfully.',
  })
  .input(z.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
