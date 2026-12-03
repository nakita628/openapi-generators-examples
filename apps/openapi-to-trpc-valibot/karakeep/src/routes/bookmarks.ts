import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        archived: v.optional(v.pipe(v.boolean(), v.description('Filter by archived status.'))),
        favourited: v.optional(v.pipe(v.boolean(), v.description('Filter by favourited status.'))),
        sortOrder: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description("Sort order by creation date. Defaults to 'desc'."),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.description('Maximum number of items to return per page.')),
        ),
        cursor: v.optional(CursorSchema),
        includeContent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
      }),
    )
    .output(PaginatedBookmarksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarks: t.procedure
    .input(
      v.intersect([
        v.partial(
          v.object({
            title: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
            archived: v.boolean(),
            favourited: v.boolean(),
            note: v.string(),
            summary: v.string(),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            crawlPriority: v.picklist(['low', 'normal']),
            importSessionId: v.string(),
            source: v.picklist([
              'api',
              'web',
              'cli',
              'mobile',
              'extension',
              'singlefile',
              'rss',
              'import',
            ]),
          }),
        ),
        v.union([
          v.object({
            type: v.literal('link'),
            url: v.pipe(v.string(), v.url()),
            precrawledArchiveId: v.optional(v.string()),
          }),
          v.object({
            type: v.literal('text'),
            text: v.string(),
            sourceUrl: v.optional(v.string()),
          }),
          v.object({
            type: v.literal('asset'),
            assetType: v.picklist(['image', 'pdf']),
            assetId: v.string(),
            fileName: v.optional(v.string()),
            sourceUrl: v.optional(v.string()),
          }),
        ]),
      ]),
    )
    .output(BookmarkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksSearch: t.procedure
    .input(
      v.object({
        q: v.pipe(v.string(), v.description('The search query string.')),
        searchMode: v.pipe(
          v.optional(v.picklist(['fts', 'semantic', 'hybrid']), 'fts'),
          v.description(
            "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
          ),
        ),
        sortOrder: v.pipe(
          v.optional(v.picklist(['asc', 'desc', 'relevance']), 'relevance'),
          v.description(
            "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
          ),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.description('Maximum number of items to return per page.')),
        ),
        cursor: v.optional(CursorSchema),
        includeContent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
      }),
    )
    .output(PaginatedBookmarksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksCheckUrl: t.procedure
    .input(
      v.object({
        url: v.pipe(v.string(), v.description('The URL to check against existing bookmarks.')),
      }),
    )
    .output(
      v.object({
        bookmarkId: v.pipe(
          v.nullable(v.string()),
          v.description('The ID of the existing bookmark, or null if the URL is not bookmarked.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkId: t.procedure
    .input(
      v.object({
        bookmarkId: BookmarkIdSchema,
        includeContent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
      }),
    )
    .output(BookmarkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksBookmarkId: t.procedure
    .input(v.object({ bookmarkId: BookmarkIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBookmarksBookmarkId: t.procedure
    .input(
      v.object({
        bookmarkId: BookmarkIdSchema,
        archived: v.optional(v.boolean()),
        favourited: v.optional(v.boolean()),
        summary: v.optional(v.nullable(v.string())),
        note: v.optional(v.string()),
        title: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1000)))),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        url: v.optional(v.pipe(v.string(), v.url())),
        description: v.optional(v.nullable(v.string())),
        author: v.optional(v.nullable(v.string())),
        publisher: v.optional(v.nullable(v.string())),
        datePublished: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        dateModified: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        text: v.optional(v.nullable(v.string())),
        assetContent: v.optional(v.nullable(v.string())),
      }),
    )
    .output(
      v.object({
        id: v.string(),
        firstCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        modifiedAt: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        title: v.optional(v.nullable(v.string())),
        archived: v.boolean(),
        favourited: v.boolean(),
        taggingStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
        summarizationStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
        embeddingStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
        note: v.optional(v.nullable(v.string())),
        summary: v.optional(v.nullable(v.string())),
        source: v.optional(
          v.nullable(
            v.picklist(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import']),
          ),
        ),
        userId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkIdContent: t.procedure
    .input(
      v.object({
        bookmarkId: BookmarkIdSchema,
        format: v.optional(
          v.pipe(
            v.picklist(['markdown', 'text']),
            v.description(
              "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
            ),
          ),
        ),
        maxChars: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000)), 12000),
          v.description(
            'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Opaque continuation cursor returned as `nextCursor` by a previous response.',
            ),
          ),
        ),
      }),
    )
    .output(BookmarkReadableContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksBookmarkIdSummarize: t.procedure
    .input(v.object({ bookmarkId: BookmarkIdSchema }))
    .output(
      v.object({
        id: v.string(),
        firstCreatedAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        modifiedAt: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        title: v.optional(v.nullable(v.string())),
        archived: v.boolean(),
        favourited: v.boolean(),
        taggingStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
        summarizationStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
        embeddingStatus: v.nullable(v.picklist(['success', 'failure', 'pending'])),
        note: v.optional(v.nullable(v.string())),
        summary: v.optional(v.nullable(v.string())),
        source: v.optional(
          v.nullable(
            v.picklist(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import']),
          ),
        ),
        userId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksBookmarkIdTags: t.procedure
    .input(
      v.object({
        bookmarkId: BookmarkIdSchema,
        tags: v.array(
          v.object({
            tagId: v.optional(v.string()),
            tagName: v.optional(v.string()),
            attachedBy: v.optional(v.picklist(['ai', 'human']), 'human'),
          }),
        ),
      }),
    )
    .output(v.object({ attached: v.array(TagIdSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksBookmarkIdTags: t.procedure
    .input(
      v.object({
        bookmarkId: BookmarkIdSchema,
        tags: v.array(
          v.object({
            tagId: v.optional(v.string()),
            tagName: v.optional(v.string()),
            attachedBy: v.optional(v.picklist(['ai', 'human']), 'human'),
          }),
        ),
      }),
    )
    .output(v.object({ detached: v.array(TagIdSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkIdLists: t.procedure
    .input(v.object({ bookmarkId: BookmarkIdSchema }))
    .output(v.object({ lists: v.array(ListSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkIdHighlights: t.procedure
    .input(v.object({ bookmarkId: BookmarkIdSchema }))
    .output(v.object({ highlights: v.array(HighlightSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksBookmarkIdAssets: t.procedure
    .input(
      v.object({
        bookmarkId: BookmarkIdSchema,
        id: v.pipe(v.string(), v.description('The ID of the previously uploaded asset.')),
        assetType: v.pipe(
          v.picklist([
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
          v.description('The type classification for this asset.'),
        ),
      }),
    )
    .output(
      v.object({
        id: v.string(),
        assetType: v.picklist([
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
        fileName: v.optional(v.nullable(v.string())),
        size: v.optional(v.nullable(v.number())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookmarksBookmarkIdAssetsAssetId: t.procedure
    .input(v.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksBookmarkIdAssetsAssetId: t.procedure
    .input(v.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
