import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Bookmark ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Bookmark ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by bookmark IDs'),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .and(/^[A-z0-9-_]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
              )
              .describe('Bookmark name'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .and(/^[A-z0-9-_]+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                  )
                  .describe('Bookmark name'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by bookmark name'),
      'webhook_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Connection ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Connection ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by associated connection ID'),
      'event_data_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Event Data ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Event Data ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by associated event data ID'),
      'label?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Bookmark label'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Bookmark label'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by label'),
      'last_used_at?': type(
        type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Last used date'),
      )
        .or(OperatorsSchema)
        .describe('Filter by last used date'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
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
    type({
      event_data_id: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('ID of the event data to bookmark'),
      webhook_id: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('ID of the associated connection'),
      label: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Descriptive name of the bookmark'),
      'name?': type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique, human-friendly name for the bookmark'),
      '+': 'reject',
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
  .input(type({ id: type('string').describe('Bookmark ID') }))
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
    type({
      id: type('string').describe('Bookmark ID'),
      'event_data_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('ID of the event data to bookmark'),
      'webhook_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('ID of the associated connection'),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Descriptive name of the bookmark'),
      'name?': type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('A unique, human-friendly name for the bookmark'),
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
  .input(type({ id: type('string').describe('Bookmark ID') }))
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
  .input(type({ id: type('string').describe('Bookmark ID') }))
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
    type({
      id: type('string').describe('Bookmark ID'),
      'target?': type("'http' | 'cli'").describe('Bookmark target'),
    }),
  )
  .output(EventArraySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
