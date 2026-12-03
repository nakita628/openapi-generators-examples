import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CursorSchema, PaginatedBookmarksSchema, TagIdSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nameContains: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['name', 'usage', 'relevance']).pipe(
            Schema.withDecodingDefault(Effect.succeed('usage')),
          ),
          attachedBy: Schema.optionalKey(Schema.Literals(['ai', 'human', 'none'])),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.Array(TagSchema),
          nextCursor: Schema.NullOr(Schema.String).annotate({
            description: 'Cursor for the next page, or null if no more results.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })))
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tagId: TagIdSchema, name: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagIdBookmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: TagIdSchema,
          sortOrder: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({ description: "Sort order by creation date. Defaults to 'desc'." }),
          limit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Maximum number of items to return per page.' }),
          ),
          cursor: Schema.optionalKey(CursorSchema),
          includeContent: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedBookmarksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
