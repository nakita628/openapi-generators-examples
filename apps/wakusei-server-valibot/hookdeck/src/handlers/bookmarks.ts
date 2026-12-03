import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark ID')),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark ID')),
              ),
            ),
          ]),
          v.description('Filter by bookmark IDs'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
              v.description('Bookmark name'),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                  v.description('Bookmark name'),
                ),
              ),
            ),
          ]),
          v.description('Filter by bookmark name'),
        ),
      ),
      webhook_id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Connection ID')),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Connection ID')),
              ),
            ),
          ]),
          v.description('Filter by associated connection ID'),
        ),
      ),
      event_data_id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event Data ID')),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event Data ID')),
              ),
            ),
          ]),
          v.description('Filter by associated event data ID'),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark label')),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark label')),
              ),
            ),
          ]),
          v.description('Filter by label'),
        ),
      ),
      last_used_at: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('Last used date'),
            ),
            OperatorsSchema,
          ]),
          v.description('Filter by last used date'),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.union([
            v.literal('created_at'),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('created_at')),
              v.length(2),
            ),
          ]),
          v.description('Sort key(s)'),
        ),
      ),
      dir: v.optional(
        v.pipe(
          v.union([
            v.picklist(['asc', 'desc']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['asc', 'desc'])),
              v.length(2),
            ),
          ]),
          v.description('Sort direction(s)'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(255),
          ),
          v.description('Result set size'),
        ),
      ),
      next: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the next set of results'),
        ),
      ),
      prev: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the previous set of results'),
        ),
      ),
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
    v.strictObject({
      event_data_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('ID of the event data to bookmark'),
      ),
      webhook_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('ID of the associated connection'),
      ),
      label: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Descriptive name of the bookmark'),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('A unique, human-friendly name for the bookmark'),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) }))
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
    v.object({
      id: v.pipe(v.string(), v.description('Bookmark ID')),
      event_data_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('ID of the event data to bookmark'),
        ),
      ),
      webhook_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('ID of the associated connection'),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Descriptive name of the bookmark'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('A unique, human-friendly name for the bookmark'),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) }))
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
    v.object({
      id: v.pipe(v.string(), v.description('Bookmark ID')),
      target: v.optional(v.pipe(v.picklist(['http', 'cli']), v.description('Bookmark target'))),
    }),
  )
  .output(EventArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
