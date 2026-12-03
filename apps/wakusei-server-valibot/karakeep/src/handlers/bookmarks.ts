import { os } from '@orpc/server'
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
    v.object({
      archived: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Filter by archived status.'),
        ),
      ),
      favourited: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Filter by favourited status.'),
        ),
      ),
      sortOrder: v.optional(
        v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description("Sort order by creation date. Defaults to 'desc'."),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Maximum number of items to return per page.'),
        ),
      ),
      cursor: v.optional(CursorSchema),
      includeContent: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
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
        v.object({ type: v.literal('text'), text: v.string(), sourceUrl: v.optional(v.string()) }),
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
    v.object({
      q: v.pipe(v.string(), v.description('The search query string.')),
      searchMode: v.optional(
        v.pipe(
          v.optional(v.picklist(['fts', 'semantic', 'hybrid']), 'fts'),
          v.description(
            "Search strategy. 'fts' uses full-text search, 'semantic' uses bookmark embeddings, and 'hybrid' fuses a fixed candidate window from both. Hybrid falls back to full-text search when the query contains no free-text terms or when embedding infrastructure is unavailable. Semantic hits below a minimum similarity are dropped, so semantic search may return fewer results than requested.",
          ),
        ),
      ),
      sortOrder: v.optional(
        v.pipe(
          v.optional(v.picklist(['asc', 'desc', 'relevance']), 'relevance'),
          v.description(
            "Sort order for results. Defaults to 'relevance'. Use 'asc' or 'desc' for date-based sorting.",
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description('Maximum number of items to return per page.'),
        ),
      ),
      cursor: v.optional(CursorSchema),
      includeContent: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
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
    v.object({
      bookmarkId: BookmarkIdSchema,
      includeContent: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          ),
        ),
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
  .input(v.object({ bookmarkId: BookmarkIdSchema }))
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
      maxChars: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50000),
            ),
            '12000',
          ),
          v.description(
            'Maximum number of Unicode characters to return. The chunk may end earlier at a paragraph or line boundary.',
          ),
          v.metadata({ default: 12000 }),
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
  .input(v.object({ bookmarkId: BookmarkIdSchema }))
  .output(v.object({ lists: v.array(ListSchema) }))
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
  .input(v.object({ bookmarkId: BookmarkIdSchema }))
  .output(v.object({ highlights: v.array(HighlightSchema) }))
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
  .input(v.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }))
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
  .input(v.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
