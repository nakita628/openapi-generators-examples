import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z
          .union([
            z.string().max(255).meta({ description: 'Bookmark ID' }),
            z.array(z.string().max(255).meta({ description: 'Bookmark ID' })),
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
            z.array(
              z
                .string()
                .regex(/^[A-z0-9-_]+$/)
                .max(155)
                .meta({ description: 'Bookmark name' }),
            ),
          ])
          .meta({ description: 'Filter by bookmark name' })
          .exactOptional(),
        webhook_id: z
          .union([
            z.string().max(255).meta({ description: 'Connection ID' }),
            z.array(z.string().max(255).meta({ description: 'Connection ID' })),
          ])
          .meta({ description: 'Filter by associated connection ID' })
          .exactOptional(),
        event_data_id: z
          .union([
            z.string().max(255).meta({ description: 'Event Data ID' }),
            z.array(z.string().max(255).meta({ description: 'Event Data ID' })),
          ])
          .meta({ description: 'Filter by associated event data ID' })
          .exactOptional(),
        label: z
          .union([
            z.string().max(255).meta({ description: 'Bookmark label' }),
            z.array(z.string().max(255).meta({ description: 'Bookmark label' })),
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
          .union([z.literal('created_at'), z.array(z.literal('created_at')).length(2)])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([z.enum(['asc', 'desc']), z.array(z.enum(['asc', 'desc'])).length(2)])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z.int().min(0).max(255).meta({ description: 'Result set size' }).exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(BookmarkPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarks: t.procedure
    .input(
      z.strictObject({
        event_data_id: z
          .string()
          .max(255)
          .meta({ description: 'ID of the event data to bookmark' }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Bookmark ID' }) }))
    .output(BookmarkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookmarksId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Bookmark ID' }) }))
    .output(DeletedBookmarkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksIdRawBody: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Bookmark ID' }) }))
    .output(RawBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksIdTrigger: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'Bookmark ID' }),
        target: z.enum(['http', 'cli']).meta({ description: 'Bookmark target' }).exactOptional(),
      }),
    )
    .output(EventArraySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
