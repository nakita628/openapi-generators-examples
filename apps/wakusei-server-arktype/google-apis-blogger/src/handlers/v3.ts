import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BlogListSchema,
  BlogSchema,
  BlogUserInfoSchema,
  CommentListSchema,
  CommentSchema,
  PageListSchema,
  PageSchema,
  PageviewsSchema,
  PostListSchema,
  PostSchema,
  PostUserInfoSchema,
  PostUserInfosListSchema,
  UserSchema,
} from '../components'

export const getV3BlogsByurl = os
  .route({
    method: 'GET',
    path: '/v3/blogs/byurl',
    tags: ['blogs'],
    description: 'Gets a blog by url.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      url: type('string'),
      'view?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'"),
    }),
  )
  .output(BlogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3BlogsBlogId = os
  .route({
    method: 'GET',
    path: '/v3/blogs/{blogId}',
    tags: ['blogs'],
    description: 'Gets a blog by id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'maxPosts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'view?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'"),
    }),
  )
  .output(BlogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3BlogsBlogIdComments = os
  .route({
    method: 'GET',
    path: '/v3/blogs/{blogId}/comments',
    tags: ['comments'],
    description: 'Lists comments by blog.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'endDate?': type('string'),
      'fetchBodies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'startDate?': type('string'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'LIVE' | 'EMPTIED' | 'PENDING' | 'SPAM'").array(),
      ),
    }),
  )
  .output(CommentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3BlogsBlogIdPages = os
  .route({
    method: 'GET',
    path: '/v3/blogs/{blogId}/pages',
    tags: ['pages'],
    description: 'Lists pages.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'fetchBodies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'LIVE' | 'DRAFT' | 'SOFT_TRASHED'").array(),
      ),
      'view?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'"),
    }),
  )
  .output(PageListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3BlogsBlogIdPages = os
  .route({
    method: 'POST',
    path: '/v3/blogs/{blogId}/pages',
    tags: ['pages'],
    description: 'Inserts a page.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'isDraft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'author?': type({
        'displayName?': type('string').describe('The display name.'),
        'id?': type('string').describe('The identifier of the creator.'),
        'image?': type({ 'url?': type('string').describe("The creator's avatar URL.") }).describe(
          "The creator's avatar.",
        ),
        'url?': type('string').describe("The URL of the creator's Profile page."),
      }).describe('The author of this Page.'),
      'blog?': type({
        'id?': type('string').describe('The identifier of the blog containing this page.'),
      }).describe('Data about the blog containing this Page.'),
      'content?': type('string').describe('The body content of this Page, in HTML.'),
      'etag?': type('string').describe('Etag of the resource.'),
      'id?': type('string').describe('The identifier for this resource.'),
      'kind?': type('string').describe('The kind of this entity. Always blogger#page.'),
      'published?': type('string').describe('RFC 3339 date-time when this Page was published.'),
      'selfLink?': type('string').describe('The API REST URL to fetch this resource from.'),
      'status?': type("'LIVE' | 'DRAFT' | 'SOFT_TRASHED'").describe(
        'The status of the page for admin resources (either LIVE or DRAFT).',
      ),
      'title?': type('string').describe(
        'The title of this entity. This is the name displayed in the Admin user interface.',
      ),
      'trashed?': type('string').describe('RFC 3339 date-time when this Page was trashed.'),
      'updated?': type('string').describe('RFC 3339 date-time when this Page was last updated.'),
      'url?': type('string').describe('The URL that this Page is displayed at.'),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3BlogsBlogIdPagesPageId = os
  .route({
    method: 'GET',
    path: '/v3/blogs/{blogId}/pages/{pageId}',
    tags: ['pages'],
    description: 'Gets a page by blog id and page id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      pageId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'view?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'"),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV3BlogsBlogIdPagesPageId = os
  .route({
    method: 'PUT',
    path: '/v3/blogs/{blogId}/pages/{pageId}',
    tags: ['pages'],
    description: 'Updates a page by blog id and page id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      pageId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'publish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'revert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'author?': type({
        'displayName?': type('string').describe('The display name.'),
        'id?': type('string').describe('The identifier of the creator.'),
        'image?': type({ 'url?': type('string').describe("The creator's avatar URL.") }).describe(
          "The creator's avatar.",
        ),
        'url?': type('string').describe("The URL of the creator's Profile page."),
      }).describe('The author of this Page.'),
      'blog?': type({
        'id?': type('string').describe('The identifier of the blog containing this page.'),
      }).describe('Data about the blog containing this Page.'),
      'content?': type('string').describe('The body content of this Page, in HTML.'),
      'etag?': type('string').describe('Etag of the resource.'),
      'id?': type('string').describe('The identifier for this resource.'),
      'kind?': type('string').describe('The kind of this entity. Always blogger#page.'),
      'published?': type('string').describe('RFC 3339 date-time when this Page was published.'),
      'selfLink?': type('string').describe('The API REST URL to fetch this resource from.'),
      'status?': type("'LIVE' | 'DRAFT' | 'SOFT_TRASHED'").describe(
        'The status of the page for admin resources (either LIVE or DRAFT).',
      ),
      'title?': type('string').describe(
        'The title of this entity. This is the name displayed in the Admin user interface.',
      ),
      'trashed?': type('string').describe('RFC 3339 date-time when this Page was trashed.'),
      'updated?': type('string').describe('RFC 3339 date-time when this Page was last updated.'),
      'url?': type('string').describe('The URL that this Page is displayed at.'),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3BlogsBlogIdPagesPageId = os
  .route({
    method: 'DELETE',
    path: '/v3/blogs/{blogId}/pages/{pageId}',
    tags: ['pages'],
    description: 'Deletes a page by blog id and page id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      pageId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'useTrash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV3BlogsBlogIdPagesPageId = os
  .route({
    method: 'PATCH',
    path: '/v3/blogs/{blogId}/pages/{pageId}',
    tags: ['pages'],
    description: 'Patches a page.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      pageId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'publish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'revert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'author?': type({
        'displayName?': type('string').describe('The display name.'),
        'id?': type('string').describe('The identifier of the creator.'),
        'image?': type({ 'url?': type('string').describe("The creator's avatar URL.") }).describe(
          "The creator's avatar.",
        ),
        'url?': type('string').describe("The URL of the creator's Profile page."),
      }).describe('The author of this Page.'),
      'blog?': type({
        'id?': type('string').describe('The identifier of the blog containing this page.'),
      }).describe('Data about the blog containing this Page.'),
      'content?': type('string').describe('The body content of this Page, in HTML.'),
      'etag?': type('string').describe('Etag of the resource.'),
      'id?': type('string').describe('The identifier for this resource.'),
      'kind?': type('string').describe('The kind of this entity. Always blogger#page.'),
      'published?': type('string').describe('RFC 3339 date-time when this Page was published.'),
      'selfLink?': type('string').describe('The API REST URL to fetch this resource from.'),
      'status?': type("'LIVE' | 'DRAFT' | 'SOFT_TRASHED'").describe(
        'The status of the page for admin resources (either LIVE or DRAFT).',
      ),
      'title?': type('string').describe(
        'The title of this entity. This is the name displayed in the Admin user interface.',
      ),
      'trashed?': type('string').describe('RFC 3339 date-time when this Page was trashed.'),
      'updated?': type('string').describe('RFC 3339 date-time when this Page was last updated.'),
      'url?': type('string').describe('The URL that this Page is displayed at.'),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3BlogsBlogIdPagesPageIdPublish = os
  .route({
    method: 'POST',
    path: '/v3/blogs/{blogId}/pages/{pageId}/publish',
    tags: ['pages'],
    description: 'Publishes a page.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      pageId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3BlogsBlogIdPagesPageIdRevert = os
  .route({
    method: 'POST',
    path: '/v3/blogs/{blogId}/pages/{pageId}/revert',
    tags: ['pages'],
    description: 'Reverts a published or scheduled page to draft state.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      pageId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(PageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3BlogsBlogIdPageviews = os
  .route({
    method: 'GET',
    path: '/v3/blogs/{blogId}/pageviews',
    tags: ['pageViews'],
    description: 'Gets page views by blog id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'range?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | '30DAYS' | '7DAYS'").array(),
      ),
    }),
  )
  .output(PageviewsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3BlogsBlogIdPosts = os
  .route({
    method: 'GET',
    path: '/v3/blogs/{blogId}/posts',
    tags: ['posts'],
    description: 'Lists posts.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'endDate?': type('string'),
      'fetchBodies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fetchImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'labels?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orderBy?': type("'ORDER_BY_UNSPECIFIED' | 'PUBLISHED' | 'UPDATED'"),
      'pageToken?': type('string'),
      'sortOption?': type("'SORT_OPTION_UNSPECIFIED' | 'DESCENDING' | 'ASCENDING'"),
      'startDate?': type('string'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'LIVE' | 'DRAFT' | 'SCHEDULED' | 'SOFT_TRASHED'").array(),
      ),
      'view?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'"),
    }),
  )
  .output(PostListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3BlogsBlogIdPosts = os
  .route({
    method: 'POST',
    path: '/v3/blogs/{blogId}/posts',
    tags: ['posts'],
    description: 'Inserts a post.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'fetchBody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fetchImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isDraft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'author?': type({
        'displayName?': type('string').describe('The display name.'),
        'id?': type('string').describe('The identifier of the creator.'),
        'image?': type({ 'url?': type('string').describe("The creator's avatar URL.") }).describe(
          "The creator's avatar.",
        ),
        'url?': type('string').describe("The URL of the creator's Profile page."),
      }).describe('The author of this Post.'),
      'blog?': type({
        'id?': type('string').describe('The identifier of the Blog that contains this Post.'),
      }).describe('Data about the blog containing this Post.'),
      'content?': type('string').describe('The content of the Post. May contain HTML markup.'),
      'customMetaData?': type('string').describe('The JSON meta-data for the Post.'),
      'etag?': type('string').describe('Etag of the resource.'),
      'id?': type('string').describe('The identifier of this Post.'),
      'images?': type(type({ 'url?': 'string' }))
        .array()
        .describe('Display image for the Post.'),
      'kind?': type('string').describe('The kind of this entity. Always blogger#post.'),
      'labels?': type('string[]').describe('The list of labels this Post was tagged with.'),
      'location?': type({
        'lat?': type('number').describe("Location's latitude."),
        'lng?': type('number').describe("Location's longitude."),
        'name?': type('string').describe('Location name.'),
        'span?': type('string').describe(
          "Location's viewport span. Can be used when rendering a map preview.",
        ),
      }).describe('The location for geotagged posts.'),
      'published?': type('string').describe('RFC 3339 date-time when this Post was published.'),
      'readerComments?': type(
        "'ALLOW' | 'DONT_ALLOW_SHOW_EXISTING' | 'DONT_ALLOW_HIDE_EXISTING'",
      ).describe('Comment control and display setting for readers of this post.'),
      'replies?': type({
        'items?': type(CommentSchema).array().describe('The List of Comments for this Post.'),
        'selfLink?': type('string').describe('The URL of the comments on this post.'),
        'totalItems?': type('string').describe('The count of comments on this post.'),
      }).describe('The container of comments on this Post.'),
      'selfLink?': type('string').describe('The API REST URL to fetch this resource from.'),
      'status?': type("'LIVE' | 'DRAFT' | 'SCHEDULED' | 'SOFT_TRASHED'").describe(
        'Status of the post. Only set for admin-level requests.',
      ),
      'title?': type('string').describe('The title of the Post.'),
      'titleLink?': type('string').describe("The title link URL, similar to atom's related link."),
      'trashed?': type('string').describe('RFC 3339 date-time when this Post was last trashed.'),
      'updated?': type('string').describe('RFC 3339 date-time when this Post was last updated.'),
      'url?': type('string').describe('The URL where this Post is displayed.'),
    }),
  )
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3BlogsBlogIdPostsBypath = os
  .route({
    method: 'GET',
    path: '/v3/blogs/{blogId}/posts/bypath',
    tags: ['posts'],
    description: 'Gets a post by path.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      path: type('string'),
      'maxComments?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'view?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'"),
    }),
  )
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3BlogsBlogIdPostsSearch = os
  .route({
    method: 'GET',
    path: '/v3/blogs/{blogId}/posts/search',
    tags: ['posts'],
    description: 'Searches for posts matching given query terms in the specified blog.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      q: type('string'),
      'fetchBodies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'orderBy?': type("'ORDER_BY_UNSPECIFIED' | 'PUBLISHED' | 'UPDATED'"),
    }),
  )
  .output(PostListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3BlogsBlogIdPostsPostId = os
  .route({
    method: 'GET',
    path: '/v3/blogs/{blogId}/posts/{postId}',
    tags: ['posts'],
    description: 'Gets a post by blog id and post id',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      postId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'fetchBody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fetchImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxComments?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'view?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'"),
    }),
  )
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV3BlogsBlogIdPostsPostId = os
  .route({
    method: 'PUT',
    path: '/v3/blogs/{blogId}/posts/{postId}',
    tags: ['posts'],
    description: 'Updates a post by blog id and post id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      postId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'fetchBody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fetchImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxComments?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'publish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'revert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'author?': type({
        'displayName?': type('string').describe('The display name.'),
        'id?': type('string').describe('The identifier of the creator.'),
        'image?': type({ 'url?': type('string').describe("The creator's avatar URL.") }).describe(
          "The creator's avatar.",
        ),
        'url?': type('string').describe("The URL of the creator's Profile page."),
      }).describe('The author of this Post.'),
      'blog?': type({
        'id?': type('string').describe('The identifier of the Blog that contains this Post.'),
      }).describe('Data about the blog containing this Post.'),
      'content?': type('string').describe('The content of the Post. May contain HTML markup.'),
      'customMetaData?': type('string').describe('The JSON meta-data for the Post.'),
      'etag?': type('string').describe('Etag of the resource.'),
      'id?': type('string').describe('The identifier of this Post.'),
      'images?': type(type({ 'url?': 'string' }))
        .array()
        .describe('Display image for the Post.'),
      'kind?': type('string').describe('The kind of this entity. Always blogger#post.'),
      'labels?': type('string[]').describe('The list of labels this Post was tagged with.'),
      'location?': type({
        'lat?': type('number').describe("Location's latitude."),
        'lng?': type('number').describe("Location's longitude."),
        'name?': type('string').describe('Location name.'),
        'span?': type('string').describe(
          "Location's viewport span. Can be used when rendering a map preview.",
        ),
      }).describe('The location for geotagged posts.'),
      'published?': type('string').describe('RFC 3339 date-time when this Post was published.'),
      'readerComments?': type(
        "'ALLOW' | 'DONT_ALLOW_SHOW_EXISTING' | 'DONT_ALLOW_HIDE_EXISTING'",
      ).describe('Comment control and display setting for readers of this post.'),
      'replies?': type({
        'items?': type(CommentSchema).array().describe('The List of Comments for this Post.'),
        'selfLink?': type('string').describe('The URL of the comments on this post.'),
        'totalItems?': type('string').describe('The count of comments on this post.'),
      }).describe('The container of comments on this Post.'),
      'selfLink?': type('string').describe('The API REST URL to fetch this resource from.'),
      'status?': type("'LIVE' | 'DRAFT' | 'SCHEDULED' | 'SOFT_TRASHED'").describe(
        'Status of the post. Only set for admin-level requests.',
      ),
      'title?': type('string').describe('The title of the Post.'),
      'titleLink?': type('string').describe("The title link URL, similar to atom's related link."),
      'trashed?': type('string').describe('RFC 3339 date-time when this Post was last trashed.'),
      'updated?': type('string').describe('RFC 3339 date-time when this Post was last updated.'),
      'url?': type('string').describe('The URL where this Post is displayed.'),
    }),
  )
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3BlogsBlogIdPostsPostId = os
  .route({
    method: 'DELETE',
    path: '/v3/blogs/{blogId}/posts/{postId}',
    tags: ['posts'],
    description: 'Deletes a post by blog id and post id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      postId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'useTrash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV3BlogsBlogIdPostsPostId = os
  .route({
    method: 'PATCH',
    path: '/v3/blogs/{blogId}/posts/{postId}',
    tags: ['posts'],
    description: 'Patches a post.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      postId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'fetchBody?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fetchImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxComments?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'publish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'revert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'author?': type({
        'displayName?': type('string').describe('The display name.'),
        'id?': type('string').describe('The identifier of the creator.'),
        'image?': type({ 'url?': type('string').describe("The creator's avatar URL.") }).describe(
          "The creator's avatar.",
        ),
        'url?': type('string').describe("The URL of the creator's Profile page."),
      }).describe('The author of this Post.'),
      'blog?': type({
        'id?': type('string').describe('The identifier of the Blog that contains this Post.'),
      }).describe('Data about the blog containing this Post.'),
      'content?': type('string').describe('The content of the Post. May contain HTML markup.'),
      'customMetaData?': type('string').describe('The JSON meta-data for the Post.'),
      'etag?': type('string').describe('Etag of the resource.'),
      'id?': type('string').describe('The identifier of this Post.'),
      'images?': type(type({ 'url?': 'string' }))
        .array()
        .describe('Display image for the Post.'),
      'kind?': type('string').describe('The kind of this entity. Always blogger#post.'),
      'labels?': type('string[]').describe('The list of labels this Post was tagged with.'),
      'location?': type({
        'lat?': type('number').describe("Location's latitude."),
        'lng?': type('number').describe("Location's longitude."),
        'name?': type('string').describe('Location name.'),
        'span?': type('string').describe(
          "Location's viewport span. Can be used when rendering a map preview.",
        ),
      }).describe('The location for geotagged posts.'),
      'published?': type('string').describe('RFC 3339 date-time when this Post was published.'),
      'readerComments?': type(
        "'ALLOW' | 'DONT_ALLOW_SHOW_EXISTING' | 'DONT_ALLOW_HIDE_EXISTING'",
      ).describe('Comment control and display setting for readers of this post.'),
      'replies?': type({
        'items?': type(CommentSchema).array().describe('The List of Comments for this Post.'),
        'selfLink?': type('string').describe('The URL of the comments on this post.'),
        'totalItems?': type('string').describe('The count of comments on this post.'),
      }).describe('The container of comments on this Post.'),
      'selfLink?': type('string').describe('The API REST URL to fetch this resource from.'),
      'status?': type("'LIVE' | 'DRAFT' | 'SCHEDULED' | 'SOFT_TRASHED'").describe(
        'Status of the post. Only set for admin-level requests.',
      ),
      'title?': type('string').describe('The title of the Post.'),
      'titleLink?': type('string').describe("The title link URL, similar to atom's related link."),
      'trashed?': type('string').describe('RFC 3339 date-time when this Post was last trashed.'),
      'updated?': type('string').describe('RFC 3339 date-time when this Post was last updated.'),
      'url?': type('string').describe('The URL where this Post is displayed.'),
    }),
  )
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3BlogsBlogIdPostsPostIdComments = os
  .route({
    method: 'GET',
    path: '/v3/blogs/{blogId}/posts/{postId}/comments',
    tags: ['comments'],
    description: 'Lists comments.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      postId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'endDate?': type('string'),
      'fetchBodies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'startDate?': type('string'),
      'status?': type("'LIVE' | 'EMPTIED' | 'PENDING' | 'SPAM'"),
      'view?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'"),
    }),
  )
  .output(CommentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3BlogsBlogIdPostsPostIdCommentsCommentId = os
  .route({
    method: 'GET',
    path: '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}',
    tags: ['comments'],
    description: 'Gets a comment by id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      postId: type('string'),
      commentId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'view?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'"),
    }),
  )
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3BlogsBlogIdPostsPostIdCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}',
    tags: ['comments'],
    description: 'Deletes a comment by blog id, post id and comment id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      postId: type('string'),
      commentId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3BlogsBlogIdPostsPostIdCommentsCommentIdApprove = os
  .route({
    method: 'POST',
    path: '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}/approve',
    tags: ['comments'],
    description: 'Marks a comment as not spam by blog id, post id and comment id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      postId: type('string'),
      commentId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontent = os
  .route({
    method: 'POST',
    path: '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}/removecontent',
    tags: ['comments'],
    description: 'Removes the content of a comment by blog id, post id and comment id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      postId: type('string'),
      commentId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3BlogsBlogIdPostsPostIdCommentsCommentIdSpam = os
  .route({
    method: 'POST',
    path: '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}/spam',
    tags: ['comments'],
    description: 'Marks a comment as spam by blog id, post id and comment id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      postId: type('string'),
      commentId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3BlogsBlogIdPostsPostIdPublish = os
  .route({
    method: 'POST',
    path: '/v3/blogs/{blogId}/posts/{postId}/publish',
    tags: ['posts'],
    description: 'Publishes a post.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      postId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'publishDate?': type('string'),
    }),
  )
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3BlogsBlogIdPostsPostIdRevert = os
  .route({
    method: 'POST',
    path: '/v3/blogs/{blogId}/posts/{postId}/revert',
    tags: ['posts'],
    description: 'Reverts a published or scheduled post to draft state.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      blogId: type('string'),
      postId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3UsersUserId = os
  .route({
    method: 'GET',
    path: '/v3/users/{userId}',
    tags: ['users'],
    description: 'Gets one user by user_id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3UsersUserIdBlogs = os
  .route({
    method: 'GET',
    path: '/v3/users/{userId}/blogs',
    tags: ['blogs'],
    description: 'Lists blogs by user.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'fetchUserInfo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'role?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'").array(),
      ),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'LIVE' | 'DELETED'").array(),
      ),
      'view?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'"),
    }),
  )
  .output(BlogListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3UsersUserIdBlogsBlogId = os
  .route({
    method: 'GET',
    path: '/v3/users/{userId}/blogs/{blogId}',
    tags: ['blogUserInfos'],
    description: 'Gets one blog and user info pair by blog id and user id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      blogId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'maxPosts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(BlogUserInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3UsersUserIdBlogsBlogIdPosts = os
  .route({
    method: 'GET',
    path: '/v3/users/{userId}/blogs/{blogId}/posts',
    tags: ['postUserInfos'],
    description: 'Lists post and user info pairs.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      blogId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'endDate?': type('string'),
      'fetchBodies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'labels?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orderBy?': type("'ORDER_BY_UNSPECIFIED' | 'PUBLISHED' | 'UPDATED'"),
      'pageToken?': type('string'),
      'startDate?': type('string'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'LIVE' | 'DRAFT' | 'SCHEDULED' | 'SOFT_TRASHED'").array(),
      ),
      'view?': type("'VIEW_TYPE_UNSPECIFIED' | 'READER' | 'AUTHOR' | 'ADMIN'"),
    }),
  )
  .output(PostUserInfosListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3UsersUserIdBlogsBlogIdPostsPostId = os
  .route({
    method: 'GET',
    path: '/v3/users/{userId}/blogs/{blogId}/posts/{postId}',
    tags: ['postUserInfos'],
    description: 'Gets one post and user info pair, by post_id and user_id.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      userId: type('string'),
      blogId: type('string'),
      postId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'maxComments?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PostUserInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
