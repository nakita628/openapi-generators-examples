import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AssetIdSchema,
  BackupIdSchema,
  BookmarkIdSchema,
  BookmarkReadableContentSchema,
  BookmarkSchema,
  CursorSchema,
  FeedIdSchema,
  FeedSchema,
  HighlightIdSchema,
  HighlightSchema,
  ListIdSchema,
  ListSchema,
  PaginatedBookmarksSchema,
  PaginatedHighlightsSchema,
  SignedAssetUrlSchema,
  TagIdSchema,
  TagSchema,
  UploadedAssetSchema,
} from './components'

export const contract = {
  getBookmarks: oc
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
    .output(PaginatedBookmarksSchema),
  postBookmarks: oc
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
    .output(BookmarkSchema),
  getBookmarksSearch: oc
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
    .output(PaginatedBookmarksSchema),
  getBookmarksCheckUrl: oc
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
    ),
  getBookmarksBookmarkId: oc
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
    .output(BookmarkSchema),
  deleteBookmarksBookmarkId: oc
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
    .input(v.object({ bookmarkId: BookmarkIdSchema })),
  patchBookmarksBookmarkId: oc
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
    ),
  getBookmarksBookmarkIdContent: oc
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
    .output(BookmarkReadableContentSchema),
  postBookmarksBookmarkIdSummarize: oc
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
    ),
  postBookmarksBookmarkIdTags: oc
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
    .output(v.object({ attached: v.array(TagIdSchema) })),
  deleteBookmarksBookmarkIdTags: oc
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
    .output(v.object({ detached: v.array(TagIdSchema) })),
  getBookmarksBookmarkIdLists: oc
    .route({
      method: 'GET',
      path: '/bookmarks/{bookmarkId}/lists',
      tags: ['Bookmarks'],
      summary: 'Get lists of a bookmark',
      description: 'Retrieve all lists that contain the specified bookmark.',
      successDescription: 'The lists that contain this bookmark.',
    })
    .input(v.object({ bookmarkId: BookmarkIdSchema }))
    .output(v.object({ lists: v.array(ListSchema) })),
  getBookmarksBookmarkIdHighlights: oc
    .route({
      method: 'GET',
      path: '/bookmarks/{bookmarkId}/highlights',
      tags: ['Bookmarks'],
      summary: 'Get highlights of a bookmark',
      description: 'Retrieve all text highlights within the specified bookmark.',
      successDescription: 'The highlights within this bookmark.',
    })
    .input(v.object({ bookmarkId: BookmarkIdSchema }))
    .output(v.object({ highlights: v.array(HighlightSchema) })),
  postBookmarksBookmarkIdAssets: oc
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
    ),
  putBookmarksBookmarkIdAssetsAssetId: oc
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
    .input(v.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
  deleteBookmarksBookmarkIdAssetsAssetId: oc
    .route({
      method: 'DELETE',
      path: '/bookmarks/{bookmarkId}/assets/{assetId}',
      tags: ['Bookmarks'],
      summary: 'Detach asset from a bookmark',
      description: 'Detach an asset from a bookmark.',
      successStatus: 204,
      successDescription: 'No content — asset was detached successfully.',
    })
    .input(v.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
  getLists: oc
    .route({
      method: 'GET',
      path: '/lists',
      tags: ['Lists'],
      summary: 'Get all lists',
      description:
        'Retrieve all bookmark lists for the authenticated user, including both manual and smart lists.',
      successDescription: 'All lists owned by or shared with the current user.',
    })
    .output(v.object({ lists: v.array(ListSchema) })),
  postLists: oc
    .route({
      method: 'POST',
      path: '/lists',
      tags: ['Lists'],
      summary: 'Create a new list',
      description:
        'Create a new bookmark list. Lists can be manual (bookmarks are added explicitly) or smart (bookmarks are matched automatically by a search query).',
      successStatus: 201,
      successDescription: 'The created list.',
    })
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
        icon: v.string(),
        type: v.optional(v.picklist(['manual', 'smart']), 'manual'),
        query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        parentId: v.optional(v.nullable(v.string())),
      }),
    )
    .output(ListSchema),
  getListsListId: oc
    .route({
      method: 'GET',
      path: '/lists/{listId}',
      tags: ['Lists'],
      summary: 'Get a single list',
      description: 'Retrieve a single list by its ID.',
      successDescription: 'The requested list.',
    })
    .input(v.object({ listId: ListIdSchema }))
    .output(ListSchema),
  deleteListsListId: oc
    .route({
      method: 'DELETE',
      path: '/lists/{listId}',
      tags: ['Lists'],
      summary: 'Delete a list',
      description:
        'Delete a list. This removes the list only — bookmarks within it are not deleted.',
      successStatus: 204,
      successDescription: 'No content — the list was deleted successfully.',
    })
    .input(v.object({ listId: ListIdSchema })),
  patchListsListId: oc
    .route({
      method: 'PATCH',
      path: '/lists/{listId}',
      tags: ['Lists'],
      summary: 'Update a list',
      description:
        'Partially update a list. Only the fields provided in the request body will be updated.',
      successDescription: 'The updated list.',
    })
    .input(
      v.object({
        listId: ListIdSchema,
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        description: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
        ),
        icon: v.optional(v.string()),
        parentId: v.optional(v.nullable(v.string())),
        query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        public: v.optional(v.boolean()),
      }),
    )
    .output(ListSchema),
  getListsListIdBookmarks: oc
    .route({
      method: 'GET',
      path: '/lists/{listId}/bookmarks',
      tags: ['Lists'],
      summary: 'Get bookmarks in a list',
      description:
        "Retrieve a paginated list of bookmarks within the specified list. For smart lists, bookmarks are computed from the list's query.",
      successDescription: 'A paginated list of bookmarks in the specified list.',
    })
    .input(
      v.object({
        listId: ListIdSchema,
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
    .output(PaginatedBookmarksSchema),
  putListsListIdBookmarksBookmarkId: oc
    .route({
      method: 'PUT',
      path: '/lists/{listId}/bookmarks/{bookmarkId}',
      tags: ['Lists'],
      summary: 'Add a bookmark to a list',
      description:
        'Add a bookmark to a manual list. This operation is idempotent — adding an already-present bookmark has no effect.',
      successStatus: 204,
      successDescription: 'No content — the bookmark was added to the list successfully.',
    })
    .input(v.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
  deleteListsListIdBookmarksBookmarkId: oc
    .route({
      method: 'DELETE',
      path: '/lists/{listId}/bookmarks/{bookmarkId}',
      tags: ['Lists'],
      summary: 'Remove a bookmark from a list',
      description: 'Remove a bookmark from a manual list.',
      successStatus: 204,
      successDescription: 'No content — the bookmark was removed from the list successfully.',
    })
    .input(v.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Get all tags',
      description:
        'Retrieve a paginated list of all tags. Supports filtering by name, attached-by source, and sorting by name, usage count, or relevance.',
      successDescription: 'A paginated list of tags with usage counts.',
    })
    .input(
      v.object({
        nameContains: v.optional(v.string()),
        sort: v.optional(v.optional(v.picklist(['name', 'usage', 'relevance']), 'usage')),
        attachedBy: v.optional(v.picklist(['ai', 'human', 'none'])),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(
      v.object({
        tags: v.array(TagSchema),
        nextCursor: v.pipe(
          v.nullable(v.string()),
          v.description('Cursor for the next page, or null if no more results.'),
        ),
      }),
    ),
  postTags: oc
    .route({
      method: 'POST',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Create a new tag',
      description:
        "Create a new tag. Tag names are normalized (trimmed and converted to the user's preferred tag style).",
      successStatus: 201,
      successDescription: 'The created tag.',
    })
    .input(v.object({ name: v.string() }))
    .output(v.object({ id: v.string(), name: v.string() })),
  getTagsTagId: oc
    .route({
      method: 'GET',
      path: '/tags/{tagId}',
      tags: ['Tags'],
      summary: 'Get a single tag',
      description: 'Retrieve a single tag by its ID, including the number of bookmarks using it.',
      successDescription: 'The requested tag with usage statistics.',
    })
    .input(v.object({ tagId: TagIdSchema }))
    .output(TagSchema),
  deleteTagsTagId: oc
    .route({
      method: 'DELETE',
      path: '/tags/{tagId}',
      tags: ['Tags'],
      summary: 'Delete a tag',
      description: 'Delete a tag. This removes the tag from all bookmarks it was attached to.',
      successStatus: 204,
      successDescription: 'No content — the tag was deleted successfully.',
    })
    .input(v.object({ tagId: TagIdSchema })),
  patchTagsTagId: oc
    .route({
      method: 'PATCH',
      path: '/tags/{tagId}',
      tags: ['Tags'],
      summary: 'Update a tag',
      description: 'Rename a tag. The new name will be normalized and trimmed.',
      successDescription: 'The updated tag.',
    })
    .input(v.object({ tagId: TagIdSchema, name: v.optional(v.string()) }))
    .output(v.object({ id: v.string(), name: v.string() })),
  getTagsTagIdBookmarks: oc
    .route({
      method: 'GET',
      path: '/tags/{tagId}/bookmarks',
      tags: ['Tags'],
      summary: 'Get bookmarks with a tag',
      description:
        'Retrieve a paginated list of all bookmarks that have the specified tag attached.',
      successDescription: 'A paginated list of bookmarks that have the specified tag.',
    })
    .input(
      v.object({
        tagId: TagIdSchema,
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
    .output(PaginatedBookmarksSchema),
  getHighlights: oc
    .route({
      method: 'GET',
      path: '/highlights',
      tags: ['Highlights'],
      summary: 'Get all highlights',
      description:
        'Retrieve a paginated list of all highlights across all bookmarks for the authenticated user.',
      successDescription: 'A paginated list of highlights.',
    })
    .input(
      v.object({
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
      }),
    )
    .output(PaginatedHighlightsSchema),
  postHighlights: oc
    .route({
      method: 'POST',
      path: '/highlights',
      tags: ['Highlights'],
      summary: 'Create a new highlight',
      description:
        "Create a new text highlight on a bookmark. Highlights are defined by character offsets within the bookmark's content and support color coding.",
      successStatus: 201,
      successDescription: 'The created highlight.',
    })
    .input(
      v.object({
        bookmarkId: v.string(),
        startOffset: v.number(),
        endOffset: v.number(),
        color: v.optional(v.picklist(['yellow', 'red', 'green', 'blue']), 'yellow'),
        text: v.nullable(v.string()),
        prefix: v.optional(v.nullable(v.string())),
        suffix: v.optional(v.nullable(v.string())),
        note: v.nullable(v.string()),
      }),
    )
    .output(HighlightSchema),
  getHighlightsHighlightId: oc
    .route({
      method: 'GET',
      path: '/highlights/{highlightId}',
      tags: ['Highlights'],
      summary: 'Get a single highlight',
      description: 'Retrieve a single highlight by its ID.',
      successDescription: 'The requested highlight.',
    })
    .input(v.object({ highlightId: HighlightIdSchema }))
    .output(HighlightSchema),
  deleteHighlightsHighlightId: oc
    .route({
      method: 'DELETE',
      path: '/highlights/{highlightId}',
      tags: ['Highlights'],
      summary: 'Delete a highlight',
      description: 'Delete a highlight by its ID.',
      successDescription: 'The deleted highlight is returned.',
    })
    .input(v.object({ highlightId: HighlightIdSchema }))
    .output(HighlightSchema),
  patchHighlightsHighlightId: oc
    .route({
      method: 'PATCH',
      path: '/highlights/{highlightId}',
      tags: ['Highlights'],
      summary: 'Update a highlight',
      description: 'Partially update a highlight. Supports changing the color or note.',
      successDescription: 'The updated highlight.',
    })
    .input(
      v.object({
        highlightId: HighlightIdSchema,
        color: v.optional(v.picklist(['yellow', 'red', 'green', 'blue'])),
        note: v.optional(v.nullable(v.string())),
      }),
    )
    .output(HighlightSchema),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/users/me',
      tags: ['Users'],
      summary: 'Get current user info',
      description:
        'Retrieve profile information for the currently authenticated user, including their name, email, and avatar.',
      successDescription: "The current user's profile information.",
    })
    .output(
      v.object({
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        email: v.optional(v.nullable(v.string())),
        image: v.optional(v.nullable(v.string())),
        localUser: v.boolean(),
      }),
    ),
  getUsersMeStats: oc
    .route({
      method: 'GET',
      path: '/users/me/stats',
      tags: ['Users'],
      summary: 'Get current user stats',
      description:
        'Retrieve usage statistics for the currently authenticated user, including bookmark counts by type, top domains, tag usage, bookmarking activity patterns, and storage usage.',
      successDescription: 'Detailed usage statistics for the current user.',
    })
    .output(
      v.object({
        numBookmarks: v.number(),
        numFavorites: v.number(),
        numArchived: v.number(),
        numTags: v.number(),
        numLists: v.number(),
        numHighlights: v.number(),
        bookmarksByType: v.object({ link: v.number(), text: v.number(), asset: v.number() }),
        topDomains: v.pipe(
          v.array(v.object({ domain: v.string(), count: v.number() })),
          v.maxLength(10),
        ),
        totalAssetSize: v.number(),
        assetsByType: v.array(
          v.object({ type: v.string(), count: v.number(), totalSize: v.number() }),
        ),
        bookmarkingActivity: v.object({
          thisWeek: v.number(),
          thisMonth: v.number(),
          thisYear: v.number(),
          byHour: v.array(v.object({ hour: v.number(), count: v.number() })),
          byDayOfWeek: v.array(v.object({ day: v.number(), count: v.number() })),
        }),
        tagUsage: v.pipe(
          v.array(v.object({ name: v.string(), count: v.number() })),
          v.maxLength(10),
        ),
        bookmarksBySource: v.array(
          v.object({
            source: v.nullable(
              v.picklist([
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
            count: v.number(),
          }),
        ),
      }),
    ),
  postAssets: oc
    .route({
      method: 'POST',
      path: '/assets',
      tags: ['Assets'],
      summary: 'Upload a new asset',
      description:
        'Upload a binary file as a new asset. The uploaded asset can then be attached to a bookmark via the POST /bookmarks/{bookmarkId}/assets endpoint.',
      successDescription:
        'The asset was uploaded successfully. Returns metadata about the uploaded asset.',
    })
    .output(UploadedAssetSchema),
  getAssetsAssetId: oc
    .route({
      method: 'GET',
      path: '/assets/{assetId}',
      tags: ['Assets'],
      summary: 'Get a single asset',
      description:
        "Download an asset's binary content. The response Content-Type header is set based on the asset's MIME type.",
      successDescription:
        "The asset's binary content. The Content-Type header reflects the asset's MIME type (e.g., image/png, application/pdf).",
    })
    .input(v.object({ assetId: AssetIdSchema })),
  getAssetsAssetIdSignedUrl: oc
    .route({
      method: 'GET',
      path: '/assets/{assetId}/signed-url',
      tags: ['Assets'],
      summary: 'Get a signed asset URL',
      description:
        'Generate a temporary signed URL that can be used to download an asset without sending an API key.',
      successDescription:
        'A temporary signed URL for downloading the asset and its expiration time.',
    })
    .input(v.object({ assetId: AssetIdSchema }))
    .output(SignedAssetUrlSchema),
  putAdminUsersUserId: oc
    .route({
      method: 'PUT',
      path: '/admin/users/{userId}',
      tags: ['Admin'],
      summary: 'Update a user (admin)',
      description:
        "Update a user's role, bookmark quota, storage quota, or browser crawling setting. Requires admin role. You cannot update your own user account via this endpoint.",
      successDescription: 'User updated successfully.',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.description('The ID of the user to update.'),
          v.metadata({ examples: ['user_123'] }),
        ),
        role: v.optional(v.picklist(['user', 'admin'])),
        bookmarkQuota: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        storageQuota: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        browserCrawlingEnabled: v.optional(v.nullable(v.boolean())),
      }),
    )
    .output(
      v.object({
        success: v.pipe(v.boolean(), v.description('Whether the update was successful.')),
      }),
    ),
  postAdminJobsTriggerRecrawl: oc
    .route({
      method: 'POST',
      path: '/admin/jobs/trigger/recrawl',
      tags: ['Admin'],
      summary: 'Trigger recrawl of links (admin)',
      description:
        'Trigger a recrawl of link bookmarks. You can filter by crawl status to target specific bookmarks (e.g., only failed ones) and by how recently they were modified. Optionally run AI inference after crawling. Requires admin role.',
      successDescription: 'Recrawl jobs triggered successfully.',
    })
    .input(
      v.pipe(
        v.object({
          crawlStatus: v.pipe(
            v.optional(v.picklist(['success', 'failure', 'pending', 'all']), 'all'),
            v.description(
              "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
            ),
          ),
          runInference: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to run AI inference after crawling.'),
          ),
          modifiedWithinSeconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.gtValue(0)),
              v.description(
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [{ crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 }],
        }),
      ),
    )
    .output(
      v.object({
        success: v.pipe(v.boolean(), v.description('Whether the job was triggered successfully.')),
      }),
    ),
  postAdminJobsTriggerReindex: oc
    .route({
      method: 'POST',
      path: '/admin/jobs/trigger/reindex',
      tags: ['Admin'],
      summary: 'Trigger reindex of all bookmarks (admin)',
      description:
        'Trigger a reindex of bookmarks in the search engine. Without modifiedWithinSeconds, this clears the existing index and re-queues all bookmarks. When set, only bookmarks modified within that many seconds are re-queued and the existing index is preserved. Requires admin role.',
      successDescription: 'Reindex jobs triggered successfully.',
    })
    .input(
      v.pipe(
        v.partial(
          v.object({
            modifiedWithinSeconds: v.pipe(
              v.pipe(v.number(), v.integer(), v.gtValue(0)),
              v.description(
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ modifiedWithinSeconds: 3600 }] }),
      ),
    )
    .output(
      v.object({
        success: v.pipe(v.boolean(), v.description('Whether the job was triggered successfully.')),
      }),
    ),
  postAdminJobsTriggerInference: oc
    .route({
      method: 'POST',
      path: '/admin/jobs/trigger/inference',
      tags: ['Admin'],
      summary: 'Trigger AI inference on bookmarks (admin)',
      description:
        'Trigger AI inference (tagging or summarization) on bookmarks. You can filter by status and by how recently bookmarks were modified. Requires admin role.',
      successDescription: 'Inference jobs triggered successfully.',
    })
    .input(
      v.pipe(
        v.object({
          type: v.pipe(
            v.picklist(['tag', 'summarize']),
            v.description(
              "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
            ),
          ),
          status: v.pipe(
            v.optional(v.picklist(['success', 'failure', 'pending', 'all']), 'all'),
            v.description(
              "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
            ),
          ),
          modifiedWithinSeconds: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.gtValue(0)),
              v.description(
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
              ),
            ),
          ),
        }),
        v.metadata({ examples: [{ type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 }] }),
      ),
    )
    .output(
      v.object({
        success: v.pipe(v.boolean(), v.description('Whether the job was triggered successfully.')),
      }),
    ),
  getBackups: oc
    .route({
      method: 'GET',
      path: '/backups',
      tags: ['Backups'],
      summary: 'Get all backups',
      description:
        'Retrieve a list of all backups for the authenticated user, including their status and metadata.',
      successDescription: 'A list of all backups.',
    })
    .output(
      v.object({
        backups: v.array(
          v.object({
            id: v.string(),
            userId: v.string(),
            assetId: v.nullable(v.string()),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            size: v.number(),
            bookmarkCount: v.number(),
            status: v.picklist(['pending', 'success', 'failure']),
            errorMessage: v.optional(v.nullable(v.string())),
          }),
        ),
      }),
    ),
  postBackups: oc
    .route({
      method: 'POST',
      path: '/backups',
      tags: ['Backups'],
      summary: 'Trigger a new backup',
      description:
        'Trigger a new full account backup. The backup is created asynchronously — use GET /backups/{backupId} to check its status.',
      successStatus: 201,
      successDescription:
        "Backup creation was triggered. The backup object is returned with a 'pending' status.",
    })
    .output(
      v.object({
        id: v.string(),
        userId: v.string(),
        assetId: v.nullable(v.string()),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        size: v.number(),
        bookmarkCount: v.number(),
        status: v.picklist(['pending', 'success', 'failure']),
        errorMessage: v.optional(v.nullable(v.string())),
      }),
    ),
  getBackupsBackupId: oc
    .route({
      method: 'GET',
      path: '/backups/{backupId}',
      tags: ['Backups'],
      summary: 'Get a single backup',
      description:
        'Retrieve metadata for a single backup, including its current status (pending, success, or failure).',
      successDescription: 'The requested backup.',
    })
    .input(v.object({ backupId: BackupIdSchema }))
    .output(
      v.object({
        id: v.string(),
        userId: v.string(),
        assetId: v.nullable(v.string()),
        createdAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        size: v.number(),
        bookmarkCount: v.number(),
        status: v.picklist(['pending', 'success', 'failure']),
        errorMessage: v.optional(v.nullable(v.string())),
      }),
    ),
  deleteBackupsBackupId: oc
    .route({
      method: 'DELETE',
      path: '/backups/{backupId}',
      tags: ['Backups'],
      summary: 'Delete a backup',
      description: 'Permanently delete a backup and its associated archive file.',
      successStatus: 204,
      successDescription: 'No content — the backup was deleted successfully.',
    })
    .input(v.object({ backupId: BackupIdSchema })),
  getBackupsBackupIdDownload: oc
    .route({
      method: 'GET',
      path: '/backups/{backupId}/download',
      tags: ['Backups'],
      summary: 'Download a backup',
      description:
        "Download a completed backup as a zip archive. The backup must have a 'success' status.",
      successDescription: 'The backup file as a zip archive.',
    })
    .input(v.object({ backupId: BackupIdSchema })),
  getFeeds: oc
    .route({
      method: 'GET',
      path: '/feeds',
      tags: ['Feeds'],
      summary: 'Get all feeds',
      description: 'Retrieve all RSS feed subscriptions for the authenticated user.',
      successDescription: 'A list of all feeds.',
    })
    .output(v.object({ feeds: v.array(FeedSchema) })),
  postFeeds: oc
    .route({
      method: 'POST',
      path: '/feeds',
      tags: ['Feeds'],
      summary: 'Create a new feed',
      description:
        'Create a new RSS feed subscription. The feed will be periodically fetched and matching items will be imported as bookmarks.',
      successStatus: 201,
      successDescription: 'The created feed.',
    })
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        url: v.pipe(v.string(), v.url(), v.maxCodePoints(2000)),
        enabled: v.boolean(),
        importTags: v.optional(v.boolean(), false),
      }),
    )
    .output(FeedSchema),
  getFeedsFeedId: oc
    .route({
      method: 'GET',
      path: '/feeds/{feedId}',
      tags: ['Feeds'],
      summary: 'Get a single feed',
      description: 'Retrieve a single RSS feed subscription by its ID.',
      successDescription: 'The requested feed.',
    })
    .input(v.object({ feedId: FeedIdSchema }))
    .output(FeedSchema),
  deleteFeedsFeedId: oc
    .route({
      method: 'DELETE',
      path: '/feeds/{feedId}',
      tags: ['Feeds'],
      summary: 'Delete a feed',
      description:
        'Delete an RSS feed subscription. Previously imported bookmarks are not affected.',
      successStatus: 204,
      successDescription: 'No content — the feed was deleted successfully.',
    })
    .input(v.object({ feedId: FeedIdSchema })),
  patchFeedsFeedId: oc
    .route({
      method: 'PATCH',
      path: '/feeds/{feedId}',
      tags: ['Feeds'],
      summary: 'Update a feed',
      description: 'Update an RSS feed subscription. Only provided fields will be changed.',
      successDescription: 'The updated feed.',
    })
    .input(
      v.object({
        feedId: FeedIdSchema,
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(2000))),
        enabled: v.optional(v.boolean()),
        importTags: v.optional(v.boolean()),
      }),
    )
    .output(FeedSchema),
  postFeedsFeedIdFetch: oc
    .route({
      method: 'POST',
      path: '/feeds/{feedId}/fetch',
      tags: ['Feeds'],
      summary: 'Trigger a feed fetch',
      description:
        'Trigger an immediate fetch of the RSS feed. The fetch is enqueued and processed asynchronously.',
      successStatus: 204,
      successDescription: 'No content — the fetch has been enqueued.',
    })
    .input(v.object({ feedId: FeedIdSchema })),
}
