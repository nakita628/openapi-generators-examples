import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AssetIdSchema,
  BookmarkIdSchema,
  BookmarkReadableContentSchema,
  BookmarkSchema,
  CursorSchema,
  HighlightSchema,
  ListSchema,
  PaginatedBookmarksSchema,
  TagIdSchema,
} from '../components'

const t = initTRPC.create()

export const bookmarksRouter = t.router({
  getBookmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Filter by archived status.' }),
          ),
          favourited: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Filter by favourited status.' }),
          ),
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
  postBookmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          archived: Schema.optionalKey(Schema.Boolean),
          favourited: Schema.optionalKey(Schema.Boolean),
          note: Schema.optionalKey(Schema.String),
          summary: Schema.optionalKey(Schema.String),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          crawlPriority: Schema.optionalKey(Schema.Literals(['low', 'normal'])),
          importSessionId: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(
            Schema.Literals([
              'api',
              'web',
              'cli',
              'mobile',
              'extension',
              'singlefile',
              'rss',
              'import',
            ]),
          ),
        }).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Union([
                Schema.Struct({
                  type: Schema.Literal('link'),
                  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  precrawledArchiveId: Schema.optionalKey(Schema.String),
                }),
                Schema.Struct({
                  type: Schema.Literal('text'),
                  text: Schema.String,
                  sourceUrl: Schema.optionalKey(Schema.String),
                }),
                Schema.Struct({
                  type: Schema.Literal('asset'),
                  assetType: Schema.Literals(['image', 'pdf']),
                  assetId: Schema.String,
                  fileName: Schema.optionalKey(Schema.String),
                  sourceUrl: Schema.optionalKey(Schema.String),
                }),
              ]),
            )(input),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookmarkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String.annotate({ description: 'The search query string.' }),
          searchMode: Schema.Literals(['fts', 'semantic', 'hybrid'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('fts')))
            .annotate({
              description:
                "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
            }),
          sortOrder: Schema.Literals(['asc', 'desc', 'relevance'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('relevance')))
            .annotate({
              description:
                "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
            }),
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
  getBookmarksCheckUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({
            description: 'The URL to check against existing bookmarks.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmarkId: Schema.NullOr(Schema.String).annotate({
            description: 'The ID of the existing bookmark, or null if the URL is not bookmarked.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmarkId: BookmarkIdSchema,
          includeContent: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookmarkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksBookmarkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBookmarksBookmarkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmarkId: BookmarkIdSchema,
          archived: Schema.optionalKey(Schema.Boolean),
          favourited: Schema.optionalKey(Schema.Boolean),
          summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
          note: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
            ),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          author: Schema.optionalKey(Schema.NullOr(Schema.String)),
          publisher: Schema.optionalKey(Schema.NullOr(Schema.String)),
          datePublished: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          dateModified: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          text: Schema.optionalKey(Schema.NullOr(Schema.String)),
          assetContent: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          firstCreatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          modifiedAt: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          archived: Schema.Boolean,
          favourited: Schema.Boolean,
          taggingStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
          summarizationStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
          embeddingStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
          note: Schema.optionalKey(Schema.NullOr(Schema.String)),
          summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
          source: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'api',
                'web',
                'cli',
                'mobile',
                'extension',
                'singlefile',
                'rss',
                'import',
              ]),
            ),
          ),
          userId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmarkId: BookmarkIdSchema,
          format: Schema.optionalKey(
            Schema.Literals(['markdown', 'text']).annotate({
              description:
                "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
            }),
          ),
          maxChars: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(12000)))
            .annotate({
              description:
                'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
            }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Opaque continuation cursor returned as `nextCursor` by a previous response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BookmarkReadableContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksBookmarkIdSummarize: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          firstCreatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          modifiedAt: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          title: Schema.optionalKey(Schema.NullOr(Schema.String)),
          archived: Schema.Boolean,
          favourited: Schema.Boolean,
          taggingStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
          summarizationStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
          embeddingStatus: Schema.NullOr(Schema.Literals(['success', 'failure', 'pending'])),
          note: Schema.optionalKey(Schema.NullOr(Schema.String)),
          summary: Schema.optionalKey(Schema.NullOr(Schema.String)),
          source: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'api',
                'web',
                'cli',
                'mobile',
                'extension',
                'singlefile',
                'rss',
                'import',
              ]),
            ),
          ),
          userId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksBookmarkIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmarkId: BookmarkIdSchema,
          tags: Schema.Array(
            Schema.Struct({
              tagId: Schema.optionalKey(Schema.String),
              tagName: Schema.optionalKey(Schema.String),
              attachedBy: Schema.Literals(['ai', 'human']).pipe(
                Schema.withDecodingDefault(Effect.succeed('human')),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ attached: Schema.Array(TagIdSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksBookmarkIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmarkId: BookmarkIdSchema,
          tags: Schema.Array(
            Schema.Struct({
              tagId: Schema.optionalKey(Schema.String),
              tagName: Schema.optionalKey(Schema.String),
              attachedBy: Schema.Literals(['ai', 'human']).pipe(
                Schema.withDecodingDefault(Effect.succeed('human')),
              ),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ detached: Schema.Array(TagIdSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkIdLists: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ lists: Schema.Array(ListSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkIdHighlights: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bookmarkId: BookmarkIdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ highlights: Schema.Array(HighlightSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksBookmarkIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmarkId: BookmarkIdSchema,
          id: Schema.String.annotate({ description: 'The ID of the previously uploaded asset.' }),
          assetType: Schema.Literals([
            'linkHtmlContent',
            'screenshot',
            'pdf',
            'assetScreenshot',
            'bannerImage',
            'fullPageArchive',
            'video',
            'bookmarkAsset',
            'precrawledArchive',
            'userUploaded',
            'avatar',
            'unknown',
          ]).annotate({ description: 'The type classification for this asset.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          assetType: Schema.Literals([
            'linkHtmlContent',
            'screenshot',
            'pdf',
            'assetScreenshot',
            'bannerImage',
            'fullPageArchive',
            'video',
            'bookmarkAsset',
            'precrawledArchive',
            'userUploaded',
            'avatar',
            'unknown',
          ]),
          fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          size: Schema.optionalKey(Schema.NullOr(Schema.Number)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookmarksBookmarkIdAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksBookmarkIdAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
