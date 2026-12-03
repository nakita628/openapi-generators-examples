import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      nameContains: v.optional(v.string()),
      sort: v.optional(v.optional(v.picklist(['name', 'usage', 'relevance']), 'usage')),
      attachedBy: v.optional(v.picklist(['ai', 'human', 'none'])),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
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
  .input(v.object({ name: v.string() }))
  .output(v.object({ id: v.string(), name: v.string() }))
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
  .input(v.object({ tagId: TagIdSchema }))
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
  .input(v.object({ tagId: TagIdSchema }))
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
  .input(v.object({ tagId: TagIdSchema, name: v.optional(v.string()) }))
  .output(v.object({ id: v.string(), name: v.string() }))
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
    v.object({
      tagId: TagIdSchema,
      sortOrder: v.optional(
        v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description("Sort order by creation date. Defaults to 'desc'."),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Maximum number of items to return per page.'),
        ),
      ),
      cursor: v.optional(CursorSchema),
      includeContent: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
      ),
    }),
  )
  .output(PaginatedBookmarksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
