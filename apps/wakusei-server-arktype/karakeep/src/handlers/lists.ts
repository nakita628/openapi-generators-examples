import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type({ lists: type(ListSchema).array() }))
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
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      icon: 'string',
      'type?': "'manual' | 'smart'",
      'query?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'parentId?': 'string | null',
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
  .input(type({ listId: ListIdSchema }))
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
  .input(type({ listId: ListIdSchema }))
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
    type({
      listId: ListIdSchema,
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'description?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      ).or('null'),
      'icon?': type('string'),
      'parentId?': type('string | null'),
      'query?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'public?': type('boolean'),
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
    type({
      listId: ListIdSchema,
      'sortOrder?': type("'asc' | 'desc'").describe(
        "Sort order by creation date. Defaults to 'desc'.",
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of items to return per page.'),
      'cursor?': CursorSchema,
      'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        ),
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
  .input(type({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }))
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
  .input(type({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
