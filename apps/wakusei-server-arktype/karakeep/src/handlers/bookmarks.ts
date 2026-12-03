import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Filter by archived status.'),
      'favourited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Filter by favourited status.'),
      'sortOrder?': type("'asc' | 'desc'").describe(
        "Sort order by creation date. Defaults to 'desc'.",
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of items to return per page.'),
      'cursor?': CursorSchema,
      'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        ),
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
    type(
      type({
        'title?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        ).or('null'),
        'archived?': 'boolean',
        'favourited?': 'boolean',
        'note?': 'string',
        'summary?': 'string',
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'crawlPriority?': "'low' | 'normal'",
        'importSessionId?': 'string',
        'source?':
          "'api' | 'web' | 'cli' | 'mobile' | 'extension' | 'singlefile' | 'rss' | 'import'",
      }),
    ).and(
      type(
        type(type({ type: "'link'", url: 'string.url', 'precrawledArchiveId?': 'string' })).or(
          type({ type: "'text'", text: 'string', 'sourceUrl?': 'string' }),
        ),
      ).or(
        type({
          type: "'asset'",
          assetType: "'image' | 'pdf'",
          assetId: 'string',
          'fileName?': 'string',
          'sourceUrl?': 'string',
        }),
      ),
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
    type({
      q: type('string').describe('The search query string.'),
      'searchMode?': type("'fts' | 'semantic' | 'hybrid'").describe(
        "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
      ),
      'sortOrder?': type("'asc' | 'desc' | 'relevance'").describe(
        "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of items to return per page.'),
      'cursor?': CursorSchema,
      'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        ),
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
  .input(type({ url: type('string').describe('The URL to check against existing bookmarks.') }))
  .output(
    type({
      bookmarkId: type('string | null').describe(
        'The ID of the existing bookmark, or null if the URL is not bookmarked.',
      ),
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
    type({
      bookmarkId: BookmarkIdSchema,
      'includeContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        ),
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
  .input(type({ bookmarkId: BookmarkIdSchema }))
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
    type({
      bookmarkId: BookmarkIdSchema,
      'archived?': type('boolean'),
      'favourited?': type('boolean'),
      'summary?': type('string | null'),
      'note?': type('string'),
      'title?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      ).or('null'),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': type('string.url'),
      'description?': type('string | null'),
      'author?': type('string | null'),
      'publisher?': type('string | null'),
      'datePublished?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'dateModified?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'text?': type('string | null'),
      'assetContent?': type('string | null'),
    }),
  )
  .output(
    type({
      id: 'string',
      'firstCreatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      modifiedAt: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'title?': 'string | null',
      archived: 'boolean',
      favourited: 'boolean',
      taggingStatus: "'success' | 'failure' | 'pending' | null",
      summarizationStatus: "'success' | 'failure' | 'pending' | null",
      embeddingStatus: "'success' | 'failure' | 'pending' | null",
      'note?': 'string | null',
      'summary?': 'string | null',
      'source?':
        "'api' | 'web' | 'cli' | 'mobile' | 'extension' | 'singlefile' | 'rss' | 'import' | null",
      userId: 'string',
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
    type({
      bookmarkId: BookmarkIdSchema,
      'format?': type("'markdown' | 'text'").describe(
        "The readable representation. If omitted with a cursor, the cursor's format is used; otherwise defaults to markdown.",
      ),
      'maxChars?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50000')
        .describe(
          'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
        ),
      'cursor?': type('string').describe(
        'Opaque continuation cursor returned as `nextCursor` by a previous response.',
      ),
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
  .input(type({ bookmarkId: BookmarkIdSchema }))
  .output(
    type({
      id: 'string',
      'firstCreatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      modifiedAt: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'title?': 'string | null',
      archived: 'boolean',
      favourited: 'boolean',
      taggingStatus: "'success' | 'failure' | 'pending' | null",
      summarizationStatus: "'success' | 'failure' | 'pending' | null",
      embeddingStatus: "'success' | 'failure' | 'pending' | null",
      'note?': 'string | null',
      'summary?': 'string | null',
      'source?':
        "'api' | 'web' | 'cli' | 'mobile' | 'extension' | 'singlefile' | 'rss' | 'import' | null",
      userId: 'string',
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
    type({
      bookmarkId: BookmarkIdSchema,
      tags: type(
        type({ 'tagId?': 'string', 'tagName?': 'string', 'attachedBy?': "'ai' | 'human'" }),
      ).array(),
    }),
  )
  .output(type({ attached: type(TagIdSchema).array() }))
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
    type({
      bookmarkId: BookmarkIdSchema,
      tags: type(
        type({ 'tagId?': 'string', 'tagName?': 'string', 'attachedBy?': "'ai' | 'human'" }),
      ).array(),
    }),
  )
  .output(type({ detached: type(TagIdSchema).array() }))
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
  .input(type({ bookmarkId: BookmarkIdSchema }))
  .output(type({ lists: type(ListSchema).array() }))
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
  .input(type({ bookmarkId: BookmarkIdSchema }))
  .output(type({ highlights: type(HighlightSchema).array() }))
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
    type({
      bookmarkId: BookmarkIdSchema,
      id: type('string').describe('The ID of the previously uploaded asset.'),
      assetType: type(
        "'linkHtmlContent' | 'screenshot' | 'pdf' | 'assetScreenshot' | 'bannerImage' | 'fullPageArchive' | 'video' | 'bookmarkAsset' | 'precrawledArchive' | 'userUploaded' | 'avatar' | 'unknown'",
      ).describe('The type classification for this asset.'),
    }),
  )
  .output(
    type({
      id: 'string',
      assetType:
        "'linkHtmlContent' | 'screenshot' | 'pdf' | 'assetScreenshot' | 'bannerImage' | 'fullPageArchive' | 'video' | 'bookmarkAsset' | 'precrawledArchive' | 'userUploaded' | 'avatar' | 'unknown'",
      'fileName?': 'string | null',
      'size?': 'number | null',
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
  .input(type({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }))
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
  .input(type({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
