import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      nameContains: z.string().exactOptional(),
      sort: z.enum(['name', 'usage', 'relevance']).default('usage').exactOptional(),
      attachedBy: z.enum(['ai', 'human', 'none']).exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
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
  .input(z.object({ name: z.string() }))
  .output(z.object({ id: z.string(), name: z.string() }))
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
  .input(z.object({ tagId: TagIdSchema }))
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
  .input(z.object({ tagId: TagIdSchema }))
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
  .input(z.object({ tagId: TagIdSchema, name: z.string().exactOptional() }))
  .output(z.object({ id: z.string(), name: z.string() }))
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
    z.object({
      tagId: TagIdSchema,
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
