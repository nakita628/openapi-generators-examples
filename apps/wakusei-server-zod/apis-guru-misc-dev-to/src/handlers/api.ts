import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(30)
        .exactOptional(),
      tag: z.string().exactOptional(),
      tags: z.string().exactOptional(),
      tags_exclude: z.string().exactOptional(),
      username: z.string().exactOptional(),
      state: z.enum(['fresh', 'rising', 'all']).exactOptional(),
      top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .exactOptional(),
      collection_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ArticleIndexSchema))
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(z.array(ArticleIndexSchema))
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(z.array(ArticleIndexSchema))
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(z.array(ArticleIndexSchema))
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(z.array(ArticleIndexSchema))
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(z.array(ArticleIndexSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({}))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      ),
      article: z
        .object({
          body_markdown: z.string().exactOptional(),
          canonical_url: z.string().nullable().exactOptional(),
          description: z.string().exactOptional(),
          main_image: z.string().nullable().exactOptional(),
          organization_id: z.int().nullable().exactOptional(),
          published: z.boolean().default(false).exactOptional(),
          series: z.string().nullable().exactOptional(),
          tags: z.string().exactOptional(),
          title: z.string().exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      ),
      note: z.string().exactOptional(),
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
  .input(z.object({ username: z.string(), slug: z.string() }))
  .output(z.object({}))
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
  .input(z.object({ a_id: z.string().exactOptional(), p_id: z.string().exactOptional() }))
  .output(z.array(CommentSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      approved: z
        .boolean()
        .meta({ description: 'Ad must be both published and approved to be in rotation' })
        .exactOptional(),
      body_markdown: z
        .string()
        .meta({ description: 'The text (in markdown) of the ad (required)' }),
      creator_id: z
        .int()
        .meta({ description: 'Identifies the user who created the ad.' })
        .exactOptional(),
      display_to: z
        .enum(['all', 'logged_in', 'logged_out'])
        .default('all')
        .meta({ description: 'Potentially limits visitors to whom the ad is visible' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'For internal use, helps distinguish ads from one another' }),
      organization_id: z
        .int()
        .meta({ description: 'Identifies the organization to which the ad belongs' })
        .exactOptional(),
      placement_area: z
        .enum(['sidebar_left', 'sidebar_left_2', 'sidebar_right', 'post_sidebar', 'post_comments'])
        .meta({ description: 'Identifies which area of site layout the ad can appear in' }),
      published: z
        .boolean()
        .meta({ description: 'Ad must be both published and approved to be in rotation' })
        .exactOptional(),
      tag_list: z
        .string()
        .meta({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' })
        .exactOptional(),
      type_of: z
        .enum(['in_house', 'community', 'external'])
        .default('in_house')
        .meta({
          description:
            "Types of the billboards:\nin_house (created by admins),\ncommunity (created by an entity, appears on entity's content),\nexternal ( created by an entity, or a non-entity, can appear everywhere)\n",
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      ),
      approved: z
        .boolean()
        .meta({ description: 'Ad must be both published and approved to be in rotation' })
        .exactOptional(),
      body_markdown: z
        .string()
        .meta({ description: 'The text (in markdown) of the ad (required)' }),
      creator_id: z
        .int()
        .meta({ description: 'Identifies the user who created the ad.' })
        .exactOptional(),
      display_to: z
        .enum(['all', 'logged_in', 'logged_out'])
        .default('all')
        .meta({ description: 'Potentially limits visitors to whom the ad is visible' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'For internal use, helps distinguish ads from one another' }),
      organization_id: z
        .int()
        .meta({
          description:
            "Identifies the organization to which the ad belongs, required for 'community' type ads",
        })
        .exactOptional(),
      placement_area: z
        .enum(['sidebar_left', 'sidebar_left_2', 'sidebar_right', 'post_sidebar', 'post_comments'])
        .meta({ description: 'Identifies which area of site layout the ad can appear in' }),
      published: z
        .boolean()
        .meta({ description: 'Ad must be both published and approved to be in rotation' })
        .exactOptional(),
      tag_list: z
        .string()
        .meta({ description: 'Tags on which this ad can be displayed (blank is all/any tags)' })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(30)
        .exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(
    z.array(
      z
        .object({
          id: z.int32().exactOptional(),
          name: z.string().meta({ description: "The follower's name" }).exactOptional(),
          path: z
            .string()
            .meta({ description: "A path to the follower's profile" })
            .exactOptional(),
          profile_image: z
            .string()
            .meta({ description: 'Profile image (640x640)' })
            .exactOptional(),
          type_of: z.string().meta({ description: 'user_follower by default' }).exactOptional(),
          user_id: z.int32().meta({ description: "The follower's user id" }).exactOptional(),
        })
        .meta({ description: 'A follower' }),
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
  .output(z.array(FollowedTagSchema))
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
  .input(z.object({ username: z.string() }))
  .output(z.object({}))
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
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(z.array(ArticleIndexSchema))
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
    z.object({
      username: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(z.array(UserSchema))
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
  .output(z.array(PageSchema))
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
    z.object({
      body_json: z.string().meta({ description: 'For JSON pages, the JSON body' }).exactOptional(),
      body_markdown: z
        .string()
        .meta({ description: 'The text (in markdown) of the ad (required)' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'For internal use, helps similar pages from one another' })
        .exactOptional(),
      is_top_level_path: z
        .boolean()
        .meta({
          description:
            "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
        })
        .exactOptional(),
      slug: z
        .string()
        .meta({ description: 'Used to link to this page in URLs, must be unique and URL-safe' })
        .exactOptional(),
      template: z
        .enum(['contained', 'full_within_layout', 'nav_bar_included', 'json'])
        .default('contained')
        .meta({ description: 'Controls what kind of layout the page is rendered in' })
        .exactOptional(),
      title: z.string().meta({ description: 'Title of the page' }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      ),
      body_json: z
        .string()
        .nullable()
        .meta({ description: 'For JSON pages, the JSON body' })
        .exactOptional(),
      body_markdown: z
        .string()
        .nullable()
        .meta({ description: 'The text (in markdown) of the ad (required)' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'For internal use, helps similar pages from one another' }),
      is_top_level_path: z
        .boolean()
        .meta({
          description:
            "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
        })
        .exactOptional(),
      slug: z
        .string()
        .meta({ description: 'Used to link to this page in URLs, must be unique and URL-safe' }),
      social_image: z.object({}).nullable().exactOptional(),
      template: z
        .enum(['contained', 'full_within_layout', 'nav_bar_included', 'json'])
        .default('contained')
        .meta({ description: 'Controls what kind of layout the page is rendered in' }),
      title: z.string().meta({ description: 'Title of the page' }),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(30)
        .exactOptional(),
      username: z.string().exactOptional(),
    }),
  )
  .output(z.array(PodcastEpisodeIndexSchema))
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
  .input(z.object({ username: z.string() }))
  .output(z.object({}))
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
    z.object({
      category: z.enum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
      reactable_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reactable_type: z.enum(['Comment', 'Article', 'User']),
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
    z.object({
      category: z.enum(['like', 'unicorn', 'exploding_head', 'raised_hands', 'fire']),
      reactable_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reactable_type: z.enum(['Comment', 'Article', 'User']),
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(z.array(ArticleIndexSchema))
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(z.array(TagSchema))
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
  .output(z.object({}))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({}))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(24)
        .exactOptional(),
    }),
  )
  .output(z.array(VideoArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
