import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ArticleIndexSchema,
  ArticleSchema,
  CommentSchema,
  FollowedTagSchema,
  PageSchema,
  PodcastEpisodeIndexSchema,
  TagSchema,
  UserInviteParamSchema,
  UserSchema,
  VideoArticleSchema,
} from '../components'

export const postApiAdminUsers = os
  .route({
    method: 'POST',
    path: '/api/admin/users',
    tags: ['users'],
    summary: 'Invite a User',
    description:
      'This endpoint allows the client to trigger an invitation to the provided email address.\n\n        It requires a token from a user with `super_admin` privileges.',
    successDescription: 'Successful',
  })
  .input(UserInviteParamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticles = os
  .route({
    method: 'GET',
    path: '/api/articles',
    tags: ['articles'],
    summary: 'Published articles',
    description:
      'This endpoint allows the client to retrieve a list of articles.\n\n"Articles" are all the posts that users create on DEV that typically\nshow up in the feed. They can be a blog post, a discussion question,\na help thread etc. but is referred to as article within the code.\n\nBy default it will return featured, published articles ordered\nby descending popularity.\n\nIt supports pagination, each page will contain `30` articles by default.',
    successDescription: 'A List of Articles',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      tag: v.optional(v.string()),
      tags: v.optional(v.string()),
      tags_exclude: v.optional(v.string()),
      username: v.optional(v.string()),
      state: v.optional(v.picklist(['fresh', 'rising', 'all'])),
      top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      ),
      collection_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiArticles = os
  .route({
    method: 'POST',
    path: '/api/articles',
    tags: ['articles'],
    summary: 'Publish article',
    description:
      'This endpoint allows the client to create a new article.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.',
    successStatus: 201,
    successDescription: 'An Article',
  })
  .input(ArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesLatest = os
  .route({
    method: 'GET',
    path: '/api/articles/latest',
    tags: ['articles'],
    summary: 'Published articles sorted by published date',
    description:
      'This endpoint allows the client to retrieve a list of articles. ordered by descending publish date.\n\nIt supports pagination, each page will contain 30 articles by default.',
    successDescription: 'A List of Articles',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesMe = os
  .route({
    method: 'GET',
    path: '/api/articles/me',
    tags: ['articles', 'users'],
    summary: "User's articles",
    description:
      'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
    successDescription: "A List of the authenticated user's Articles",
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesMeAll = os
  .route({
    method: 'GET',
    path: '/api/articles/me/all',
    tags: ['articles', 'users'],
    summary: "User's all articles",
    description:
      'This endpoint allows the client to retrieve a list of all articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nIt will return both published and unpublished articles with pagination.\n\nUnpublished articles will be at the top of the list in reverse chronological creation order. Published articles will follow in reverse chronological publication order.\n\nBy default a page will contain 30 articles.',
    successDescription: "A List of the authenticated user's Articles",
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesMePublished = os
  .route({
    method: 'GET',
    path: '/api/articles/me/published',
    tags: ['articles', 'users'],
    summary: "User's published articles",
    description:
      'This endpoint allows the client to retrieve a list of published articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nPublished articles will be in reverse chronological publication order.\n\nIt will return published articles with pagination. By default a page will contain 30 articles.',
    successDescription: "A List of the authenticated user's Articles",
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesMeUnpublished = os
  .route({
    method: 'GET',
    path: '/api/articles/me/unpublished',
    tags: ['articles', 'users'],
    summary: "User's unpublished articles",
    description:
      'This endpoint allows the client to retrieve a list of unpublished articles on behalf of an authenticated user.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.\n\nUnpublished articles will be in reverse chronological creation order.\n\nIt will return unpublished articles with pagination. By default a page will contain 30 articles.',
    successDescription: "A List of the authenticated user's Articles",
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesId = os
  .route({
    method: 'GET',
    path: '/api/articles/{id}',
    tags: ['articles'],
    summary: 'Published article by id',
    description:
      'This endpoint allows the client to retrieve a single published article given its `id`.',
    successDescription: 'An Article',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiArticlesId = os
  .route({
    method: 'PUT',
    path: '/api/articles/{id}',
    tags: ['articles'],
    summary: 'Update an article by id',
    description:
      'This endpoint allows the client to update an existing article.\n\n"Articles" are all the posts that users create on DEV that typically show up in the feed. They can be a blog post, a discussion question, a help thread etc. but is referred to as article within the code.',
    successDescription: 'An Article',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      article: v.optional(
        v.object({
          body_markdown: v.optional(v.string()),
          canonical_url: v.optional(v.nullable(v.string())),
          description: v.optional(v.string()),
          main_image: v.optional(v.nullable(v.string())),
          organization_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
          published: v.optional(v.boolean(), false),
          series: v.optional(v.nullable(v.string())),
          tags: v.optional(v.string()),
          title: v.optional(v.string()),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiArticlesIdUnpublish = os
  .route({
    method: 'PUT',
    path: '/api/articles/{id}/unpublish',
    tags: ['articles'],
    summary: 'Unpublish an article',
    description:
      "This endpoint allows the client to unpublish an article.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThe article will be unpublished and will no longer be visible to the public. It will remain\nin the database and will set back to draft status on the author's posts dashboard. Any\nnotifications associated with the article will be deleted. Any comments on the article\nwill remain.",
    successStatus: 204,
    successDescription: 'Article successfully unpublished',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      note: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArticlesUsernameSlug = os
  .route({
    method: 'GET',
    path: '/api/articles/{username}/{slug}',
    tags: ['articles'],
    summary: 'Published article by path',
    description:
      'This endpoint allows the client to retrieve a single published article given its `path`.',
    successDescription: 'An Article',
  })
  .input(v.object({ username: v.string(), slug: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiComments = os
  .route({
    method: 'GET',
    path: '/api/comments',
    tags: ['comments'],
    summary: 'Comments',
    description:
      'This endpoint allows the client to retrieve all comments belonging to an article or podcast episode as threaded conversations.\n\nIt will return the all top level comments with their nested comments as threads. See the format specification for further details.',
    successDescription: 'A List of Comments',
  })
  .input(v.object({ a_id: v.optional(v.string()), p_id: v.optional(v.string()) }))
  .output(v.array(CommentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCommentsId = os
  .route({
    method: 'GET',
    path: '/api/comments/{id}',
    tags: ['comments'],
    summary: 'Comment by id',
    description:
      'This endpoint allows the client to retrieve a comment as well as his descendants comments.\n\n  It will return the required comment (the root) with its nested descendants as a thread.\n\n  See the format specification for further details.',
    successDescription: 'A List of the Comments',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDisplayAds = os
  .route({
    method: 'GET',
    path: '/api/display_ads',
    tags: ['display ads'],
    summary: 'display ads',
    description: 'This endpoint allows the client to retrieve a list of all display ads.',
    successDescription: 'successful',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDisplayAds = os
  .route({
    method: 'POST',
    path: '/api/display_ads',
    tags: ['display ads'],
    summary: 'display ads',
    description: 'This endpoint allows the client to create a new display ad.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      approved: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Ad must be both published and approved to be in rotation'),
        ),
      ),
      body_markdown: v.pipe(
        v.string(),
        v.description('The text (in markdown) of the ad (required)'),
      ),
      creator_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Identifies the user who created the ad.'),
        ),
      ),
      display_to: v.pipe(
        v.optional(v.picklist(['all', 'logged_in', 'logged_out']), 'all'),
        v.description('Potentially limits visitors to whom the ad is visible'),
      ),
      name: v.pipe(
        v.string(),
        v.description('For internal use, helps distinguish ads from one another'),
      ),
      organization_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Identifies the organization to which the ad belongs'),
        ),
      ),
      placement_area: v.pipe(
        v.picklist([
          'sidebar_left',
          'sidebar_left_2',
          'sidebar_right',
          'post_sidebar',
          'post_comments',
        ]),
        v.description('Identifies which area of site layout the ad can appear in'),
      ),
      published: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Ad must be both published and approved to be in rotation'),
        ),
      ),
      tag_list: v.optional(
        v.pipe(
          v.string(),
          v.description('Tags on which this ad can be displayed (blank is all/any tags)'),
        ),
      ),
      type_of: v.pipe(
        v.optional(v.picklist(['in_house', 'community', 'external']), 'in_house'),
        v.description(
          "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDisplayAdsId = os
  .route({
    method: 'GET',
    path: '/api/display_ads/{id}',
    tags: ['display ads'],
    summary: 'display ad',
    description: 'This endpoint allows the client to retrieve a single display ad, via its id.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDisplayAdsId = os
  .route({
    method: 'PUT',
    path: '/api/display_ads/{id}',
    tags: ['display ads'],
    summary: 'display ads',
    description:
      'This endpoint allows the client to update the attributes of a single display ad, via its id.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      approved: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Ad must be both published and approved to be in rotation'),
        ),
      ),
      body_markdown: v.pipe(
        v.string(),
        v.description('The text (in markdown) of the ad (required)'),
      ),
      creator_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Identifies the user who created the ad.'),
        ),
      ),
      display_to: v.optional(
        v.pipe(
          v.optional(v.picklist(['all', 'logged_in', 'logged_out']), 'all'),
          v.description('Potentially limits visitors to whom the ad is visible'),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('For internal use, helps distinguish ads from one another'),
      ),
      organization_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Identifies the organization to which the ad belongs, required for 'community' type ads",
          ),
        ),
      ),
      placement_area: v.pipe(
        v.picklist([
          'sidebar_left',
          'sidebar_left_2',
          'sidebar_right',
          'post_sidebar',
          'post_comments',
        ]),
        v.description('Identifies which area of site layout the ad can appear in'),
      ),
      published: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Ad must be both published and approved to be in rotation'),
        ),
      ),
      tag_list: v.optional(
        v.pipe(
          v.string(),
          v.description('Tags on which this ad can be displayed (blank is all/any tags)'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDisplayAdsIdUnpublish = os
  .route({
    method: 'PUT',
    path: '/api/display_ads/{id}/unpublish',
    tags: ['display ads'],
    summary: 'unpublish',
    description:
      'This endpoint allows the client to remove a display ad from rotation by un-publishing it.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFollowersUsers = os
  .route({
    method: 'GET',
    path: '/api/followers/users',
    tags: ['followers'],
    summary: 'Followers',
    description:
      'This endpoint allows the client to retrieve a list of the followers they have.\n        "Followers" are users that are following other users on the website.\n        It supports pagination, each page will contain 80 followers by default.',
    successDescription: 'A List of followers',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            name: v.pipe(v.string(), v.description("The follower's name")),
            path: v.pipe(v.string(), v.description("A path to the follower's profile")),
            profile_image: v.pipe(v.string(), v.description('Profile image (640x640)')),
            type_of: v.pipe(v.string(), v.description('user_follower by default')),
            user_id: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description("The follower's user id"),
            ),
          }),
        ),
        v.description('A follower'),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFollowsTags = os
  .route({
    method: 'GET',
    path: '/api/follows/tags',
    tags: ['followed_tags', 'tags'],
    summary: 'Followed Tags',
    description: 'This endpoint allows the client to retrieve a list of the tags they follow.',
    successDescription: 'A List of followed tags',
  })
  .output(v.array(FollowedTagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizationsUsername = os
  .route({
    method: 'GET',
    path: '/api/organizations/{username}',
    tags: ['organizations'],
    summary: 'An organization',
    description:
      'This endpoint allows the client to retrieve a single organization by their username',
    successDescription: 'An Organization',
  })
  .input(v.object({ username: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizationsUsernameArticles = os
  .route({
    method: 'GET',
    path: '/api/organizations/{username}/articles',
    tags: ['organizations', 'articles'],
    summary: "Organization's Articles",
    description:
      'This endpoint allows the client to retrieve a list of Articles belonging to the organization\n\nIt supports pagination, each page will contain `30` users by default.',
    successDescription: "An Organization's Articles",
  })
  .input(
    v.object({
      username: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrganizationsUsernameUsers = os
  .route({
    method: 'GET',
    path: '/api/organizations/{username}/users',
    tags: ['organizations', 'users'],
    summary: "Organization's users",
    description:
      'This endpoint allows the client to retrieve a list of users belonging to the organization\n\nIt supports pagination, each page will contain `30` users by default.',
    successDescription: "An Organization's users",
  })
  .input(
    v.object({
      username: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPages = os
  .route({
    method: 'GET',
    path: '/api/pages',
    tags: ['pages'],
    summary: 'show details for all pages',
    description: 'This endpoint allows the client to retrieve details for all Page objects.',
    successDescription: 'successful',
  })
  .output(v.array(PageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPages = os
  .route({
    method: 'POST',
    path: '/api/pages',
    tags: ['pages'],
    summary: 'pages',
    description: 'This endpoint allows the client to create a new page.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      body_json: v.optional(v.pipe(v.string(), v.description('For JSON pages, the JSON body'))),
      body_markdown: v.optional(
        v.pipe(v.string(), v.description('The text (in markdown) of the ad (required)')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('For internal use, helps similar pages from one another')),
      ),
      is_top_level_path: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
          ),
        ),
      ),
      slug: v.optional(
        v.pipe(
          v.string(),
          v.description('Used to link to this page in URLs, must be unique and URL-safe'),
        ),
      ),
      template: v.pipe(
        v.optional(
          v.picklist(['contained', 'full_within_layout', 'nav_bar_included', 'json']),
          'contained',
        ),
        v.description('Controls what kind of layout the page is rendered in'),
      ),
      title: v.optional(v.pipe(v.string(), v.description('Title of the page'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPagesId = os
  .route({
    method: 'GET',
    path: '/api/pages/{id}',
    tags: ['pages'],
    summary: 'show details for a page',
    description:
      'This endpoint allows the client to retrieve details for a single Page object, specified by ID.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPagesId = os
  .route({
    method: 'PUT',
    path: '/api/pages/{id}',
    tags: ['pages'],
    summary: 'update details for a page',
    description:
      'This endpoint allows the client to retrieve details for a single Page object, specified by ID.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      body_json: v.optional(
        v.pipe(v.nullable(v.string()), v.description('For JSON pages, the JSON body')),
      ),
      body_markdown: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The text (in markdown) of the ad (required)'),
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('For internal use, helps similar pages from one another'),
      ),
      is_top_level_path: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
          ),
        ),
      ),
      slug: v.pipe(
        v.string(),
        v.description('Used to link to this page in URLs, must be unique and URL-safe'),
      ),
      social_image: v.optional(v.nullable(v.object({}))),
      template: v.pipe(
        v.optional(
          v.picklist(['contained', 'full_within_layout', 'nav_bar_included', 'json']),
          'contained',
        ),
        v.description('Controls what kind of layout the page is rendered in'),
      ),
      title: v.pipe(v.string(), v.description('Title of the page')),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPagesId = os
  .route({
    method: 'DELETE',
    path: '/api/pages/{id}',
    tags: ['pages'],
    summary: 'remove a page',
    description: 'This endpoint allows the client to delete a single Page object, specified by ID.',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPodcastEpisodes = os
  .route({
    method: 'GET',
    path: '/api/podcast_episodes',
    tags: ['podcast_episodes'],
    summary: 'Podcast Episodes',
    description:
      'This endpoint allows the client to retrieve a list of podcast episodes.\n        "Podcast episodes" are episodes belonging to podcasts.\n        It will only return active (reachable) podcast episodes that belong to published podcasts available on the platform, ordered by descending publication date.\n        It supports pagination, each page will contain 30 articles by default.',
    successDescription: 'A List of Podcast episodes filtered by username',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      username: v.optional(v.string()),
    }),
  )
  .output(v.array(PodcastEpisodeIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProfileImagesUsername = os
  .route({
    method: 'GET',
    path: '/api/profile_images/{username}',
    tags: ['profile images'],
    summary: 'A Users or organizations profile image',
    description:
      'This endpoint allows the client to retrieve a user or organization profile image information by its\n        corresponding username.',
    successDescription: 'An object containing profile image details',
  })
  .input(v.object({ username: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiReactions = os
  .route({
    method: 'POST',
    path: '/api/reactions',
    tags: ['reactions'],
    summary: 'create reaction',
    description:
      'This endpoint allows the client to create a reaction to a specified reactable (eg, Article, Comment, or User). For examples:\n        * "Like"ing an Article will create a new "like" Reaction from the user for that Articles\n        * "Like"ing that Article a second time will return the previous "like"',
    successDescription: 'successful',
  })
  .input(
    v.object({
      category: v.picklist(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
      reactable_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      reactable_type: v.picklist(['Comment', 'Article', 'User']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiReactionsToggle = os
  .route({
    method: 'POST',
    path: '/api/reactions/toggle',
    tags: ['reactions'],
    summary: 'toggle reaction',
    description:
      'This endpoint allows the client to toggle the user\'s reaction to a specified reactable (eg, Article, Comment, or User). For examples:\n        * "Like"ing an Article will create a new "like" Reaction from the user for that Articles\n        * "Like"ing that Article a second time will remove the "like" from the user',
    successDescription: 'successful',
  })
  .input(
    v.object({
      category: v.picklist(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
      reactable_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      reactable_type: v.picklist(['Comment', 'Article', 'User']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReadinglist = os
  .route({
    method: 'GET',
    path: '/api/readinglist',
    tags: ['readinglist'],
    summary: 'Readinglist',
    description:
      'This endpoint allows the client to retrieve a list of articles that were saved to a Users readinglist.\n        It supports pagination, each page will contain `30` articles by default',
    successDescription: 'A list of articles in the users readinglist',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(ArticleIndexSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTags = os
  .route({
    method: 'GET',
    path: '/api/tags',
    tags: ['tags'],
    summary: 'Tags',
    description:
      'This endpoint allows the client to retrieve a list of tags that can be used to tag articles.\n\nIt will return tags ordered by popularity.\n\nIt supports pagination, each page will contain 10 tags by default.',
    successDescription: 'A List of all tags',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(v.array(TagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersMe = os
  .route({
    method: 'GET',
    path: '/api/users/me',
    tags: ['users'],
    summary: 'The authenticated user',
    description:
      'This endpoint allows the client to retrieve information about the authenticated user',
    successDescription: 'successful',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersId = os
  .route({
    method: 'GET',
    path: '/api/users/{id}',
    tags: ['users'],
    summary: 'A User',
    description:
      "This endpoint allows the client to retrieve a single user, either by id\nor by the user's username.\n\nFor complete documentation, see the v0 API docs: https://developers.forem.com/api/v0#tag/users/operation/getUser",
    successDescription: 'successful',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUsersIdSuspend = os
  .route({
    method: 'PUT',
    path: '/api/users/{id}/suspend',
    tags: ['users'],
    summary: 'Suspend a User',
    description:
      "This endpoint allows the client to suspend a user.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThis specified user will be assigned the 'suspended' role. Suspending a user will stop the\nuser from posting new posts and comments. It doesn't delete any of the user's content, just\nprevents them from creating new content while suspended. Users are not notified of their suspension\nin the UI, so if you want them to know about this, you must notify them.",
    successStatus: 204,
    successDescription: 'User successfully unpublished',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiUsersIdUnpublish = os
  .route({
    method: 'PUT',
    path: '/api/users/{id}/unpublish',
    tags: ['users'],
    summary: "Unpublish a User's Articles and Comments",
    description:
      "This endpoint allows the client to unpublish all of the articles and\ncomments created by a user.\n\nThe user associated with the API key must have any 'admin' or 'moderator' role.\n\nThis specified user's articles and comments will be unpublished and will no longer be\nvisible to the public. They will remain in the database and will set back to draft status\non the specified user's  dashboard. Any notifications associated with the specified user's\narticles and comments will be deleted.\n\nNote this endpoint unpublishes articles and comments asychronously: it will return a 204 NO CONTENT\nstatus code immediately, but the articles and comments will not be unpublished until the\nrequest is completed on the server.",
    successStatus: 204,
    successDescription: "User's articles and comments successfully unpublished",
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiVideos = os
  .route({
    method: 'GET',
    path: '/api/videos',
    tags: ['videos', 'articles'],
    summary: 'Articles with a video',
    description:
      'This endpoint allows the client to retrieve a list of articles that are uploaded with a video.\n\nIt will only return published video articles ordered by descending popularity.\n\nIt supports pagination, each page will contain 24 articles by default.',
    successDescription: 'A List of all articles with videos',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '24',
          ),
          v.metadata({ default: 24 }),
        ),
      ),
    }),
  )
  .output(v.array(VideoArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
