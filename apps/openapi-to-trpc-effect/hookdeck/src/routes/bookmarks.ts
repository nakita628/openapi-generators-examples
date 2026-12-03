import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'Bookmark ID' }),
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'Bookmark ID' }),
              ),
            ]).annotate({ description: 'Filter by bookmark IDs' }),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(/^[A-z0-9-_]+$/),
                Schema.makeFilter((input) => [...input].length <= 155, {
                  expected: 'a string of at most 155 characters',
                }),
              ).annotate({ description: 'Bookmark name' }),
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^[A-z0-9-_]+$/),
                  Schema.makeFilter((input) => [...input].length <= 155, {
                    expected: 'a string of at most 155 characters',
                  }),
                ).annotate({ description: 'Bookmark name' }),
              ),
            ]).annotate({ description: 'Filter by bookmark name' }),
          ),
          webhook_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'Connection ID' }),
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'Connection ID' }),
              ),
            ]).annotate({ description: 'Filter by associated connection ID' }),
          ),
          event_data_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'Event Data ID' }),
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'Event Data ID' }),
              ),
            ]).annotate({ description: 'Filter by associated event data ID' }),
          ),
          label: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({ description: 'Bookmark label' }),
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({ description: 'Bookmark label' }),
              ),
            ]).annotate({ description: 'Filter by label' }),
          ),
          last_used_at: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'Last used date' }),
              OperatorsSchema,
            ]).annotate({ description: 'Filter by last used date' }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('created_at'),
              Schema.Array(Schema.Literal('created_at')).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort key(s)' }),
          ),
          dir: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['asc', 'desc']),
              Schema.Array(Schema.Literals(['asc', 'desc'])).check(Schema.isBetweenLength(2, 2)),
            ]).annotate({ description: 'Sort direction(s)' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(255),
            ).annotate({ description: 'Result set size' }),
          ),
          next: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookmarkPaginatedResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            event_data_id: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'ID of the event data to bookmark' }),
            webhook_id: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'ID of the associated connection' }),
            label: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Descriptive name of the bookmark' }),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[A-z0-9-_]+$/),
                Schema.makeFilter((input) => [...input].length <= 155, {
                  expected: 'a string of at most 155 characters',
                }),
              ).annotate({ description: 'A unique, human-friendly name for the bookmark' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['event_data_id', 'webhook_id', 'label', 'name'].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookmarkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Bookmark ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookmarkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookmarksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Bookmark ID' }),
          event_data_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'ID of the event data to bookmark' }),
          ),
          webhook_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'ID of the associated connection' }),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Descriptive name of the bookmark' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-z0-9-_]+$/),
              Schema.makeFilter((input) => [...input].length <= 155, {
                expected: 'a string of at most 155 characters',
              }),
            ).annotate({ description: 'A unique, human-friendly name for the bookmark' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookmarkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Bookmark ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedBookmarkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksIdRawBody: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Bookmark ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RawBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksIdTrigger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Bookmark ID' }),
          target: Schema.optionalKey(
            Schema.Literals(['http', 'cli']).annotate({ description: 'Bookmark target' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventArraySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
