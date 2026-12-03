import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        archived: z.boolean().meta({ description: 'Filter by archived status.' }).exactOptional(),
        favourited: z
          .boolean()
          .meta({ description: 'Filter by favourited status.' })
          .exactOptional(),
        sortOrder: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: "Sort order by creation date. Defaults to 'desc'." })
          .exactOptional(),
        limit: z
          .number()
          .meta({ description: 'Maximum number of items to return per page.' })
          .exactOptional(),
        cursor: CursorSchema.exactOptional(),
        includeContent: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          })
          .exactOptional(),
      }),
    )
    .output(PaginatedBookmarksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarks: t.procedure
    .input(
      z.intersection(
        z.object({
          title: z.string().max(1000).nullable().exactOptional(),
          archived: z.boolean().exactOptional(),
          favourited: z.boolean().exactOptional(),
          note: z.string().exactOptional(),
          summary: z.string().exactOptional(),
          createdAt: z.iso.datetime({ offset: true }).exactOptional(),
          crawlPriority: z.enum(['low', 'normal']).exactOptional(),
          importSessionId: z.string().exactOptional(),
          source: z
            .enum(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import'])
            .exactOptional(),
        }),
        z.xor([
          z.object({
            type: z.literal('link'),
            url: z.url(),
            precrawledArchiveId: z.string().exactOptional(),
          }),
          z.object({
            type: z.literal('text'),
            text: z.string(),
            sourceUrl: z.string().exactOptional(),
          }),
          z.object({
            type: z.literal('asset'),
            assetType: z.enum(['image', 'pdf']),
            assetId: z.string(),
            fileName: z.string().exactOptional(),
            sourceUrl: z.string().exactOptional(),
          }),
        ]),
      ),
    )
    .output(BookmarkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksSearch: t.procedure
    .input(
      z.object({
        q: z.string().meta({ description: 'The search query string.' }),
        searchMode: z
          .enum(['fts', 'semantic', 'hybrid'])
          .default('fts')
          .meta({
            description:
              "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
          })
          .exactOptional(),
        sortOrder: z
          .enum(['asc', 'desc', 'relevance'])
          .default('relevance')
          .meta({
            description:
              "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
          })
          .exactOptional(),
        limit: z
          .number()
          .meta({ description: 'Maximum number of items to return per page.' })
          .exactOptional(),
        cursor: CursorSchema.exactOptional(),
        includeContent: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          })
          .exactOptional(),
      }),
    )
    .output(PaginatedBookmarksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksCheckUrl: t.procedure
    .input(
      z.object({
        url: z.string().meta({ description: 'The URL to check against existing bookmarks.' }),
      }),
    )
    .output(
      z.object({
        bookmarkId: z
          .string()
          .nullable()
          .meta({
            description: 'The ID of the existing bookmark, or null if the URL is not bookmarked.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkId: t.procedure
    .input(
      z.object({
        bookmarkId: BookmarkIdSchema,
        includeContent: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          })
          .exactOptional(),
      }),
    )
    .output(BookmarkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksBookmarkId: t.procedure
    .input(z.object({ bookmarkId: BookmarkIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBookmarksBookmarkId: t.procedure
    .input(
      z.object({
        bookmarkId: BookmarkIdSchema,
        archived: z.boolean().exactOptional(),
        favourited: z.boolean().exactOptional(),
        summary: z.string().nullable().exactOptional(),
        note: z.string().exactOptional(),
        title: z.string().max(1000).nullable().exactOptional(),
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        url: z.url().exactOptional(),
        description: z.string().nullable().exactOptional(),
        author: z.string().nullable().exactOptional(),
        publisher: z.string().nullable().exactOptional(),
        datePublished: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        dateModified: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        text: z.string().nullable().exactOptional(),
        assetContent: z.string().nullable().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string(),
        firstCreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAt: z.iso.datetime({ offset: true }),
        modifiedAt: z.iso.datetime({ offset: true }).nullable(),
        title: z.string().nullable().exactOptional(),
        archived: z.boolean(),
        favourited: z.boolean(),
        taggingStatus: z.enum(['success', 'failure', 'pending']).nullable(),
        summarizationStatus: z.enum(['success', 'failure', 'pending']).nullable(),
        embeddingStatus: z.enum(['success', 'failure', 'pending']).nullable(),
        note: z.string().nullable().exactOptional(),
        summary: z.string().nullable().exactOptional(),
        source: z
          .enum(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import'])
          .nullable()
          .exactOptional(),
        userId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkIdContent: t.procedure
    .input(
      z.object({
        bookmarkId: BookmarkIdSchema,
        format: z
          .enum(['markdown', 'text'])
          .meta({
            description:
              "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
          })
          .exactOptional(),
        maxChars: z
          .int()
          .min(1)
          .max(50000)
          .default(12000)
          .meta({
            description:
              'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
          })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              'Opaque continuation cursor returned as `nextCursor` by a previous response.',
          })
          .exactOptional(),
      }),
    )
    .output(BookmarkReadableContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksBookmarkIdSummarize: t.procedure
    .input(z.object({ bookmarkId: BookmarkIdSchema }))
    .output(
      z.object({
        id: z.string(),
        firstCreatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAt: z.iso.datetime({ offset: true }),
        modifiedAt: z.iso.datetime({ offset: true }).nullable(),
        title: z.string().nullable().exactOptional(),
        archived: z.boolean(),
        favourited: z.boolean(),
        taggingStatus: z.enum(['success', 'failure', 'pending']).nullable(),
        summarizationStatus: z.enum(['success', 'failure', 'pending']).nullable(),
        embeddingStatus: z.enum(['success', 'failure', 'pending']).nullable(),
        note: z.string().nullable().exactOptional(),
        summary: z.string().nullable().exactOptional(),
        source: z
          .enum(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import'])
          .nullable()
          .exactOptional(),
        userId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksBookmarkIdTags: t.procedure
    .input(
      z.object({
        bookmarkId: BookmarkIdSchema,
        tags: z.array(
          z.object({
            tagId: z.string().exactOptional(),
            tagName: z.string().exactOptional(),
            attachedBy: z.enum(['ai', 'human']).default('human').exactOptional(),
          }),
        ),
      }),
    )
    .output(z.object({ attached: z.array(TagIdSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksBookmarkIdTags: t.procedure
    .input(
      z.object({
        bookmarkId: BookmarkIdSchema,
        tags: z.array(
          z.object({
            tagId: z.string().exactOptional(),
            tagName: z.string().exactOptional(),
            attachedBy: z.enum(['ai', 'human']).default('human').exactOptional(),
          }),
        ),
      }),
    )
    .output(z.object({ detached: z.array(TagIdSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkIdLists: t.procedure
    .input(z.object({ bookmarkId: BookmarkIdSchema }))
    .output(z.object({ lists: z.array(ListSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBookmarksBookmarkIdHighlights: t.procedure
    .input(z.object({ bookmarkId: BookmarkIdSchema }))
    .output(z.object({ highlights: z.array(HighlightSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBookmarksBookmarkIdAssets: t.procedure
    .input(
      z.object({
        bookmarkId: BookmarkIdSchema,
        id: z.string().meta({ description: 'The ID of the previously uploaded asset.' }),
        assetType: z
          .enum([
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
          ])
          .meta({ description: 'The type classification for this asset.' }),
      }),
    )
    .output(
      z.object({
        id: z.string(),
        assetType: z.enum([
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
        fileName: z.string().nullable().exactOptional(),
        size: z.number().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBookmarksBookmarkIdAssetsAssetId: t.procedure
    .input(z.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBookmarksBookmarkIdAssetsAssetId: t.procedure
    .input(z.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
