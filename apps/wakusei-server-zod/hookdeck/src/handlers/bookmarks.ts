import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BookmarkPaginatedResultSchema,
  BookmarkSchema,
  DeletedBookmarkResponseSchema,
  EventArraySchema,
  OperatorsSchema,
  RawBodySchema,
} from '../components'

export const getBookmarks = os
  .route({
    method: 'GET',
    path: '/bookmarks',
    tags: ['Bookmarks'],
    summary: 'Get bookmarks',
    successDescription: 'List of bookmarks',
  })
  .input(
    z.object({
      id: z
        .union([
          z.string().max(255).meta({ description: 'Bookmark ID' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).meta({ description: 'Bookmark ID' })),
          ),
        ])
        .meta({ description: 'Filter by bookmark IDs' })
        .exactOptional(),
      name: z
        .union([
          z
            .string()
            .regex(/^[A-z0-9-_]+$/)
            .max(155)
            .meta({ description: 'Bookmark name' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[A-z0-9-_]+$/)
                .max(155)
                .meta({ description: 'Bookmark name' }),
            ),
          ),
        ])
        .meta({ description: 'Filter by bookmark name' })
        .exactOptional(),
      webhook_id: z
        .union([
          z.string().max(255).meta({ description: 'Connection ID' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).meta({ description: 'Connection ID' })),
          ),
        ])
        .meta({ description: 'Filter by associated connection ID' })
        .exactOptional(),
      event_data_id: z
        .union([
          z.string().max(255).meta({ description: 'Event Data ID' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).meta({ description: 'Event Data ID' })),
          ),
        ])
        .meta({ description: 'Filter by associated event data ID' })
        .exactOptional(),
      label: z
        .union([
          z.string().max(255).meta({ description: 'Bookmark label' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).meta({ description: 'Bookmark label' })),
          ),
        ])
        .meta({ description: 'Filter by label' })
        .exactOptional(),
      last_used_at: z
        .union([
          z.iso.datetime({ offset: true }).nullable().meta({ description: 'Last used date' }),
          OperatorsSchema,
        ])
        .meta({ description: 'Filter by last used date' })
        .exactOptional(),
      order_by: z
        .union([
          z.literal('created_at'),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('created_at')).length(2),
          ),
        ])
        .meta({ description: 'Sort key(s)' })
        .exactOptional(),
      dir: z
        .union([
          z.enum(['asc', 'desc']),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['asc', 'desc'])).length(2),
          ),
        ])
        .meta({ description: 'Sort direction(s)' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(255),
        )
        .meta({ description: 'Result set size' })
        .exactOptional(),
      next: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the next set of results' })
        .exactOptional(),
      prev: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the previous set of results' })
        .exactOptional(),
    }),
  )
  .output(BookmarkPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookmarks = os
  .route({
    method: 'POST',
    path: '/bookmarks',
    tags: ['Bookmarks'],
    summary: 'Create a bookmark',
    successDescription: 'A single bookmark',
  })
  .input(
    z.strictObject({
      event_data_id: z.string().max(255).meta({ description: 'ID of the event data to bookmark' }),
      webhook_id: z.string().max(255).meta({ description: 'ID of the associated connection' }),
      label: z.string().max(255).meta({ description: 'Descriptive name of the bookmark' }),
      name: z
        .string()
        .regex(/^[A-z0-9-_]+$/)
        .max(155)
        .meta({ description: 'A unique, human-friendly name for the bookmark' })
        .exactOptional(),
    }),
  )
  .output(BookmarkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookmarksId = os
  .route({
    method: 'GET',
    path: '/bookmarks/{id}',
    tags: ['Bookmarks'],
    summary: 'Get a single bookmark',
    successDescription: 'A single bookmark',
  })
  .input(z.object({ id: z.string().meta({ description: 'Bookmark ID' }) }))
  .output(BookmarkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBookmarksId = os
  .route({
    method: 'PUT',
    path: '/bookmarks/{id}',
    tags: ['Bookmarks'],
    summary: 'Update a bookmark',
    successDescription: 'A single bookmark',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Bookmark ID' }),
      event_data_id: z
        .string()
        .max(255)
        .meta({ description: 'ID of the event data to bookmark' })
        .exactOptional(),
      webhook_id: z
        .string()
        .max(255)
        .meta({ description: 'ID of the associated connection' })
        .exactOptional(),
      label: z
        .string()
        .max(255)
        .meta({ description: 'Descriptive name of the bookmark' })
        .exactOptional(),
      name: z
        .string()
        .regex(/^[A-z0-9-_]+$/)
        .max(155)
        .meta({ description: 'A unique, human-friendly name for the bookmark' })
        .exactOptional(),
    }),
  )
  .output(BookmarkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBookmarksId = os
  .route({
    method: 'DELETE',
    path: '/bookmarks/{id}',
    tags: ['Bookmarks'],
    summary: 'Delete a bookmark',
    successDescription: "An object with deleted bookmark's id",
  })
  .input(z.object({ id: z.string().meta({ description: 'Bookmark ID' }) }))
  .output(DeletedBookmarkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookmarksIdRawBody = os
  .route({
    method: 'GET',
    path: '/bookmarks/{id}/raw_body',
    tags: ['Bookmarks'],
    summary: 'Get a bookmark raw body data',
    successDescription: 'A request raw body data',
  })
  .input(z.object({ id: z.string().meta({ description: 'Bookmark ID' }) }))
  .output(RawBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookmarksIdTrigger = os
  .route({
    method: 'POST',
    path: '/bookmarks/{id}/trigger',
    tags: ['Bookmarks'],
    summary: 'Trigger a bookmark',
    successDescription: 'Array of created events',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Bookmark ID' }),
      target: z.enum(['http', 'cli']).meta({ description: 'Bookmark target' }).exactOptional(),
    }),
  )
  .output(EventArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
