import { os } from '@orpc/server'
import { type } from 'arktype'
import { CursorSchema, PaginatedBookmarksSchema, TagIdSchema, TagSchema } from '../components'

export const getTags = os
  .route({
    method: 'GET',
    path: '/tags',
    tags: ['Tags'],
    summary: 'Get all tags',
    description:
      'Retrieve a paginated list of all tags. Supports filtering by name, attached-by source, and sorting by name, usage count, or relevance.',
    successDescription: 'A paginated list of tags with usage counts.',
  })
  .input(
    type({
      'nameContains?': type('string'),
      'sort?': type("'name' | 'usage' | 'relevance'"),
      'attachedBy?': type("'ai' | 'human' | 'none'"),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(
    type({
      tags: type(TagSchema).array(),
      nextCursor: type('string | null').describe(
        'Cursor for the next page, or null if no more results.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTags = os
  .route({
    method: 'POST',
    path: '/tags',
    tags: ['Tags'],
    summary: 'Create a new tag',
    description:
      "Create a new tag. Tag names are normalized (trimmed and converted to the user's preferred tag style).",
    successStatus: 201,
    successDescription: 'The created tag.',
  })
  .input(type({ name: 'string' }))
  .output(type({ id: 'string', name: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsTagId = os
  .route({
    method: 'GET',
    path: '/tags/{tagId}',
    tags: ['Tags'],
    summary: 'Get a single tag',
    description: 'Retrieve a single tag by its ID, including the number of bookmarks using it.',
    successDescription: 'The requested tag with usage statistics.',
  })
  .input(type({ tagId: TagIdSchema }))
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsTagId = os
  .route({
    method: 'DELETE',
    path: '/tags/{tagId}',
    tags: ['Tags'],
    summary: 'Delete a tag',
    description: 'Delete a tag. This removes the tag from all bookmarks it was attached to.',
    successStatus: 204,
    successDescription: 'No content — the tag was deleted successfully.',
  })
  .input(type({ tagId: TagIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTagsTagId = os
  .route({
    method: 'PATCH',
    path: '/tags/{tagId}',
    tags: ['Tags'],
    summary: 'Update a tag',
    description: 'Rename a tag. The new name will be normalized and trimmed.',
    successDescription: 'The updated tag.',
  })
  .input(type({ tagId: TagIdSchema, 'name?': type('string') }))
  .output(type({ id: 'string', name: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsTagIdBookmarks = os
  .route({
    method: 'GET',
    path: '/tags/{tagId}/bookmarks',
    tags: ['Tags'],
    summary: 'Get bookmarks with a tag',
    description: 'Retrieve a paginated list of all bookmarks that have the specified tag attached.',
    successDescription: 'A paginated list of bookmarks that have the specified tag.',
  })
  .input(
    type({
      tagId: TagIdSchema,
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
