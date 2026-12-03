import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        archived: z
          .stringbool()
          .meta({ description: 'Filter by archived status.' })
          .exactOptional(),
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
    .input(z.object({ bookmarkId: BookmarkIdSchema })),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.object({ attached: z.array(TagIdSchema) })),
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
    .output(z.object({ detached: z.array(TagIdSchema) })),
  getBookmarksBookmarkIdLists: oc
    .route({
      method: 'GET',
      path: '/bookmarks/{bookmarkId}/lists',
      tags: ['Bookmarks'],
      summary: 'Get lists of a bookmark',
      description: 'Retrieve all lists that contain the specified bookmark.',
      successDescription: 'The lists that contain this bookmark.',
    })
    .input(z.object({ bookmarkId: BookmarkIdSchema }))
    .output(z.object({ lists: z.array(ListSchema) })),
  getBookmarksBookmarkIdHighlights: oc
    .route({
      method: 'GET',
      path: '/bookmarks/{bookmarkId}/highlights',
      tags: ['Bookmarks'],
      summary: 'Get highlights of a bookmark',
      description: 'Retrieve all text highlights within the specified bookmark.',
      successDescription: 'The highlights within this bookmark.',
    })
    .input(z.object({ bookmarkId: BookmarkIdSchema }))
    .output(z.object({ highlights: z.array(HighlightSchema) })),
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
    .input(z.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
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
    .input(z.object({ bookmarkId: BookmarkIdSchema, assetId: AssetIdSchema })),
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
    .output(z.object({ lists: z.array(ListSchema) })),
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
      z.object({
        name: z.string().min(1).max(100),
        description: z.string().min(0).max(500).exactOptional(),
        icon: z.string(),
        type: z.enum(['manual', 'smart']).default('manual').exactOptional(),
        query: z.string().min(1).exactOptional(),
        parentId: z.string().nullable().exactOptional(),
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
    .input(z.object({ listId: ListIdSchema }))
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
    .input(z.object({ listId: ListIdSchema })),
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
      z.object({
        listId: ListIdSchema,
        name: z.string().min(1).max(100).exactOptional(),
        description: z.string().min(0).max(500).nullable().exactOptional(),
        icon: z.string().exactOptional(),
        parentId: z.string().nullable().exactOptional(),
        query: z.string().min(1).exactOptional(),
        public: z.boolean().exactOptional(),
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
      z.object({
        listId: ListIdSchema,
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
    .input(z.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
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
    .input(z.object({ listId: ListIdSchema, bookmarkId: BookmarkIdSchema })),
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
      z.object({
        nameContains: z.string().exactOptional(),
        sort: z.enum(['name', 'usage', 'relevance']).default('usage').exactOptional(),
        attachedBy: z.enum(['ai', 'human', 'none']).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        tags: z.array(TagSchema),
        nextCursor: z
          .string()
          .nullable()
          .meta({ description: 'Cursor for the next page, or null if no more results.' }),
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
    .input(z.object({ name: z.string() }))
    .output(z.object({ id: z.string(), name: z.string() })),
  getTagsTagId: oc
    .route({
      method: 'GET',
      path: '/tags/{tagId}',
      tags: ['Tags'],
      summary: 'Get a single tag',
      description: 'Retrieve a single tag by its ID, including the number of bookmarks using it.',
      successDescription: 'The requested tag with usage statistics.',
    })
    .input(z.object({ tagId: TagIdSchema }))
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
    .input(z.object({ tagId: TagIdSchema })),
  patchTagsTagId: oc
    .route({
      method: 'PATCH',
      path: '/tags/{tagId}',
      tags: ['Tags'],
      summary: 'Update a tag',
      description: 'Rename a tag. The new name will be normalized and trimmed.',
      successDescription: 'The updated tag.',
    })
    .input(z.object({ tagId: TagIdSchema, name: z.string().exactOptional() }))
    .output(z.object({ id: z.string(), name: z.string() })),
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
      z.object({
        tagId: TagIdSchema,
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
      z.object({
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
      z.object({
        bookmarkId: z.string(),
        startOffset: z.number(),
        endOffset: z.number(),
        color: z.enum(['yellow', 'red', 'green', 'blue']).default('yellow').exactOptional(),
        text: z.string().nullable(),
        prefix: z.string().nullable().exactOptional(),
        suffix: z.string().nullable().exactOptional(),
        note: z.string().nullable(),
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
    .input(z.object({ highlightId: HighlightIdSchema }))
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
    .input(z.object({ highlightId: HighlightIdSchema }))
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
      z.object({
        highlightId: HighlightIdSchema,
        color: z.enum(['yellow', 'red', 'green', 'blue']).exactOptional(),
        note: z.string().nullable().exactOptional(),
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
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        email: z.string().nullable().exactOptional(),
        image: z.string().nullable().exactOptional(),
        localUser: z.boolean(),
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
      z.object({
        numBookmarks: z.number(),
        numFavorites: z.number(),
        numArchived: z.number(),
        numTags: z.number(),
        numLists: z.number(),
        numHighlights: z.number(),
        bookmarksByType: z.object({ link: z.number(), text: z.number(), asset: z.number() }),
        topDomains: z.array(z.object({ domain: z.string(), count: z.number() })).max(10),
        totalAssetSize: z.number(),
        assetsByType: z.array(
          z.object({ type: z.string(), count: z.number(), totalSize: z.number() }),
        ),
        bookmarkingActivity: z.object({
          thisWeek: z.number(),
          thisMonth: z.number(),
          thisYear: z.number(),
          byHour: z.array(z.object({ hour: z.number(), count: z.number() })),
          byDayOfWeek: z.array(z.object({ day: z.number(), count: z.number() })),
        }),
        tagUsage: z.array(z.object({ name: z.string(), count: z.number() })).max(10),
        bookmarksBySource: z.array(
          z.object({
            source: z
              .enum(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import'])
              .nullable(),
            count: z.number(),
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
    .input(z.object({ assetId: AssetIdSchema })),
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
    .input(z.object({ assetId: AssetIdSchema }))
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
      z.object({
        userId: z
          .string()
          .meta({ description: 'The ID of the user to update.', examples: ['user_123'] }),
        role: z.enum(['user', 'admin']).exactOptional(),
        bookmarkQuota: z.int().min(0).nullable().exactOptional(),
        storageQuota: z.int().min(0).nullable().exactOptional(),
        browserCrawlingEnabled: z.boolean().nullable().exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().meta({ description: 'Whether the update was successful.' }),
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
      z
        .object({
          crawlStatus: z
            .enum(['success', 'failure', 'pending', 'all'])
            .default('all')
            .meta({
              description:
                "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
            })
            .exactOptional(),
          runInference: z
            .boolean()
            .default(false)
            .meta({ description: 'Whether to run AI inference after crawling.' })
            .exactOptional(),
          modifiedWithinSeconds: z
            .int()
            .positive()
            .meta({
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [{ crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 }],
        }),
    )
    .output(
      z.object({
        success: z.boolean().meta({ description: 'Whether the job was triggered successfully.' }),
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
      z
        .object({
          modifiedWithinSeconds: z
            .int()
            .positive()
            .meta({
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ modifiedWithinSeconds: 3600 }] }),
    )
    .output(
      z.object({
        success: z.boolean().meta({ description: 'Whether the job was triggered successfully.' }),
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
      z
        .object({
          type: z
            .enum(['tag', 'summarize'])
            .meta({
              description:
                "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
            }),
          status: z
            .enum(['success', 'failure', 'pending', 'all'])
            .default('all')
            .meta({
              description:
                "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
            })
            .exactOptional(),
          modifiedWithinSeconds: z
            .int()
            .positive()
            .meta({
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 }] }),
    )
    .output(
      z.object({
        success: z.boolean().meta({ description: 'Whether the job was triggered successfully.' }),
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
      z.object({
        backups: z.array(
          z.object({
            id: z.string(),
            userId: z.string(),
            assetId: z.string().nullable(),
            createdAt: z.iso.datetime({ offset: true }),
            size: z.number(),
            bookmarkCount: z.number(),
            status: z.enum(['pending', 'success', 'failure']),
            errorMessage: z.string().nullable().exactOptional(),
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
      z.object({
        id: z.string(),
        userId: z.string(),
        assetId: z.string().nullable(),
        createdAt: z.iso.datetime({ offset: true }),
        size: z.number(),
        bookmarkCount: z.number(),
        status: z.enum(['pending', 'success', 'failure']),
        errorMessage: z.string().nullable().exactOptional(),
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
    .input(z.object({ backupId: BackupIdSchema }))
    .output(
      z.object({
        id: z.string(),
        userId: z.string(),
        assetId: z.string().nullable(),
        createdAt: z.iso.datetime({ offset: true }),
        size: z.number(),
        bookmarkCount: z.number(),
        status: z.enum(['pending', 'success', 'failure']),
        errorMessage: z.string().nullable().exactOptional(),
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
    .input(z.object({ backupId: BackupIdSchema })),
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
    .input(z.object({ backupId: BackupIdSchema })),
  getFeeds: oc
    .route({
      method: 'GET',
      path: '/feeds',
      tags: ['Feeds'],
      summary: 'Get all feeds',
      description: 'Retrieve all RSS feed subscriptions for the authenticated user.',
      successDescription: 'A list of all feeds.',
    })
    .output(z.object({ feeds: z.array(FeedSchema) })),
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
      z.object({
        name: z.string().min(1).max(100),
        url: z.url().max(2000),
        enabled: z.boolean(),
        importTags: z.boolean().default(false).exactOptional(),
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
    .input(z.object({ feedId: FeedIdSchema }))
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
    .input(z.object({ feedId: FeedIdSchema })),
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
      z.object({
        feedId: FeedIdSchema,
        name: z.string().min(1).max(100).exactOptional(),
        url: z.url().max(2000).exactOptional(),
        enabled: z.boolean().exactOptional(),
        importTags: z.boolean().exactOptional(),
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
    .input(z.object({ feedId: FeedIdSchema })),
}
