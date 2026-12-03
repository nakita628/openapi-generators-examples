import { os } from '@orpc/server'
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

export const getBookmarks = os
  .route({
    method: 'GET',
    path: '/bookmarks',
    tags: ['Bookmarks'],
    summary: 'Get all bookmarks',
    description:
      'Retrieve a paginated list of all bookmarks for the authenticated user. Supports filtering by archived/favourited status and sorting by date.',
    successDescription: 'A paginated list of bookmarks.',
  })
  .input(
    z.object({
      archived: z.stringbool().meta({ description: 'Filter by archived status.' }).exactOptional(),
      favourited: z
        .stringbool()
        .meta({ description: 'Filter by favourited status.' })
        .exactOptional(),
      sortOrder: z
        .enum(['asc', 'desc'])
        .default('desc')
        .meta({ description: "Sort order by creation date. Defaults to 'desc'." })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Maximum number of items to return per page.' })
        .exactOptional(),
      cursor: CursorSchema.exactOptional(),
      includeContent: z
        .stringbool()
        .default(false)
        .meta({
          description:
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        })
        .exactOptional(),
    }),
  )
  .output(PaginatedBookmarksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookmarks = os
  .route({
    method: 'POST',
    path: '/bookmarks',
    tags: ['Bookmarks'],
    summary: 'Create a new bookmark',
    description:
      'Create a new bookmark. The bookmark type (link, text, or asset) is determined by the `type` field in the request body. For link bookmarks, if the URL already exists, the existing bookmark is returned with a 200 status.',
    successDescription:
      'A bookmark with this URL already exists. The existing bookmark is returned.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookmarksSearch = os
  .route({
    method: 'GET',
    path: '/bookmarks/search',
    tags: ['Bookmarks'],
    summary: 'Search bookmarks',
    description:
      'Search across all bookmarks using full-text, semantic, or hybrid ranking. Full-text search covers bookmark titles, content, descriptions, and notes. Results default to full-text relevance sorting; semantic and hybrid modes support relevance sorting only.',
    successDescription: 'A paginated list of bookmarks matching the search query.',
  })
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Maximum number of items to return per page.' })
        .exactOptional(),
      cursor: CursorSchema.exactOptional(),
      includeContent: z
        .stringbool()
        .default(false)
        .meta({
          description:
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        })
        .exactOptional(),
    }),
  )
  .output(PaginatedBookmarksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookmarksCheckUrl = os
  .route({
    method: 'GET',
    path: '/bookmarks/check-url',
    tags: ['Bookmarks'],
    summary: 'Check if a URL exists in bookmarks',
    description:
      'Check if a URL is already bookmarked. Uses substring matching to find candidates, then normalizes URLs (ignoring hash fragments and trailing slashes) for exact comparison.',
    successDescription:
      'Object indicating whether the URL is bookmarked. `bookmarkId` is `null` if not found.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookmarksBookmarkId = os
  .route({
    method: 'GET',
    path: '/bookmarks/{bookmarkId}',
    tags: ['Bookmarks'],
    summary: 'Get a single bookmark',
    description: 'Retrieve a single bookmark by its ID, including its tags, content, and assets.',
    successDescription: 'The requested bookmark.',
  })
  .input(
    z.object({
      bookmarkId: BookmarkIdSchema,
      includeContent: z
        .stringbool()
        .default(false)
        .meta({
          description:
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        })
        .exactOptional(),
    }),
  )
  .output(BookmarkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBookmarksBookmarkId = os
  .route({
    method: 'DELETE',
    path: '/bookmarks/{bookmarkId}',
    tags: ['Bookmarks'],
    summary: 'Delete a bookmark',
    description:
      'Permanently delete a bookmark and all its associated data (tags, highlights, assets).',
    successStatus: 204,
    successDescription: 'No content — the bookmark was deleted successfully.',
  })
  .input(z.object({ bookmarkId: BookmarkIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBookmarksBookmarkId = os
  .route({
    method: 'PATCH',
    path: '/bookmarks/{bookmarkId}',
    tags: ['Bookmarks'],
    summary: 'Update a bookmark',
    description:
      'Partially update a bookmark. Only the fields provided in the request body will be updated. Supports updating common fields (title, note, archived, favourited) as well as type-specific fields.',
    successDescription: 'The updated bookmark.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookmarksBookmarkIdContent = os
  .route({
    method: 'GET',
    path: '/bookmarks/{bookmarkId}/content',
    tags: ['Bookmarks'],
    summary: 'Get readable bookmark content',
    description:
      'Retrieve a bounded chunk of an agent-readable bookmark representation. Link content is rendered from extracted HTML; text and media bookmarks use their stored or extracted text. Continue reading by passing the opaque `nextCursor` from the previous response.',
    successDescription: 'A bounded chunk of readable bookmark content.',
  })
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
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50000),
        )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookmarksBookmarkIdSummarize = os
  .route({
    method: 'POST',
    path: '/bookmarks/{bookmarkId}/summarize',
    tags: ['Bookmarks'],
    summary: 'Summarize a bookmark',
    description:
      'Trigger AI summarization for a bookmark. The summary is generated asynchronously and attached to the bookmark. Returns the updated bookmark record.',
    successDescription: 'The bookmark with the updated summary.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookmarksBookmarkIdTags = os
  .route({
    method: 'POST',
    path: '/bookmarks/{bookmarkId}/tags',
    tags: ['Bookmarks'],
    summary: 'Attach tags to a bookmark',
    description:
      "Attach one or more tags to a bookmark. Tags can be identified by ID or name. If a tag name is provided and the tag doesn't exist, it will be created automatically.",
    successDescription: 'The IDs of the tags that were attached.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBookmarksBookmarkIdTags = os
  .route({
    method: 'DELETE',
    path: '/bookmarks/{bookmarkId}/tags',
    tags: ['Bookmarks'],
    summary: 'Detach tags from a bookmark',
    description: 'Detach one or more tags from a bookmark. Tags can be identified by ID or name.',
    successDescription: 'The IDs of the tags that were detached.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookmarksBookmarkIdLists = os
  .route({
    method: 'GET',
    path: '/bookmarks/{bookmarkId}/lists',
    tags: ['Bookmarks'],
    summary: 'Get lists of a bookmark',
    description: 'Retrieve all lists that contain the specified bookmark.',
    successDescription: 'The lists that contain this bookmark.',
  })
  .input(z.object({ bookmarkId: BookmarkIdSchema }))
  .output(z.object({ lists: z.array(ListSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBookmarksBookmarkIdHighlights = os
  .route({
    method: 'GET',
    path: '/bookmarks/{bookmarkId}/highlights',
    tags: ['Bookmarks'],
    summary: 'Get highlights of a bookmark',
    description: 'Retrieve all text highlights within the specified bookmark.',
    successDescription: 'The highlights within this bookmark.',
  })
  .input(z.object({ bookmarkId: BookmarkIdSchema }))
  .output(z.object({ highlights: z.array(HighlightSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBookmarksBookmarkIdAssets = os
  .route({
    method: 'POST',
    path: '/bookmarks/{bookmarkId}/assets',
    tags: ['Bookmarks'],
    summary: 'Attach asset to a bookmark',
    description:
      'Attach a previously uploaded asset to a bookmark. The asset must be uploaded first via the POST /assets endpoint.',
    successStatus: 201,
    successDescription: 'The asset was attached successfully.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBookmarksBookmarkIdAssetsAssetId = os
  .route({
    method: 'PUT',
    path: '/bookmarks/{bookmarkId}/assets/{assetId}',
    tags: ['Bookmarks'],
    summary: 'Replace asset on a bookmark',
    description:
      'Replace an existing asset on a bookmark with a different previously uploaded asset.',
    successStatus: 204,
    successDescription: 'No content — asset was replaced successfully.',
  })
  .input(z.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBookmarksBookmarkIdAssetsAssetId = os
  .route({
    method: 'DELETE',
    path: '/bookmarks/{bookmarkId}/assets/{assetId}',
    tags: ['Bookmarks'],
    summary: 'Detach asset from a bookmark',
    description: 'Detach an asset from a bookmark.',
    successStatus: 204,
    successDescription: 'No content — asset was detached successfully.',
  })
  .input(z.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
