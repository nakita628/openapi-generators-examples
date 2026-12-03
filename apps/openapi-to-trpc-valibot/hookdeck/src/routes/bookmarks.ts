import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BookmarkPaginatedResultSchema,
  BookmarkSchema,
  DeletedBookmarkResponseSchema,
  EventArraySchema,
  OperatorsSchema,
  RawBodySchema,
} from '../components'

const t = initTRPC.create()

export const bookmarksRouter = t.router({
  getBookmarks: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark ID')),
              v.array(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark ID')),
              ),
            ]),
            v.description('Filter by bookmark IDs'),
          ),
          name: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('Bookmark name'),
              ),
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                  v.description('Bookmark name'),
                ),
              ),
            ]),
            v.description('Filter by bookmark name'),
          ),
          webhook_id: v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Connection ID')),
              v.array(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Connection ID')),
              ),
            ]),
            v.description('Filter by associated connection ID'),
          ),
          event_data_id: v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event Data ID')),
              v.array(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event Data ID')),
              ),
            ]),
            v.description('Filter by associated event data ID'),
          ),
          label: v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark label')),
              v.array(
                v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark label')),
              ),
            ]),
            v.description('Filter by label'),
          ),
          last_used_at: v.pipe(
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
          order_by: v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(v.array(v.literal('created_at')), v.length(2)),
            ]),
            v.description('Sort key(s)'),
          ),
          dir: v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(v.array(v.picklist(['asc', 'desc'])), v.length(2)),
            ]),
            v.description('Sort direction(s)'),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
            v.description('Result set size'),
          ),
          next: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
          prev: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        }),
      ),
    )
    .output(BookmarkPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) }))
    .output(BookmarkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookmarksId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) }))
    .output(DeletedBookmarkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksIdRawBody: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) }))
    .output(RawBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksIdTrigger: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('Bookmark ID')),
        target: v.optional(v.pipe(v.picklist(['http', 'cli']), v.description('Bookmark target'))),
      }),
    )
    .output(EventArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
