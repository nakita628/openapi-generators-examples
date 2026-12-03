import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getV3BlogsByurl: oc
    .route({
      method: 'GET',
      path: '/v3/blogs/byurl',
      tags: ['blogs'],
      description: 'Gets a blog by url.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        url: z.string(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(BlogSchema),
  getV3BlogsBlogId: oc
    .route({
      method: 'GET',
      path: '/v3/blogs/{blogId}',
      tags: ['blogs'],
      description: 'Gets a blog by id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxPosts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(BlogSchema),
  getV3BlogsBlogIdComments: oc
    .route({
      method: 'GET',
      path: '/v3/blogs/{blogId}/comments',
      tags: ['comments'],
      description: 'Lists comments by blog.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        fetchBodies: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['LIVE', 'EMPTIED', 'PENDING', 'SPAM'])),
          )
          .exactOptional(),
      }),
    )
    .output(CommentListSchema),
  getV3BlogsBlogIdPages: oc
    .route({
      method: 'GET',
      path: '/v3/blogs/{blogId}/pages',
      tags: ['pages'],
      description: 'Lists pages.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fetchBodies: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['LIVE', 'DRAFT', 'SOFT_TRASHED'])),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(PageListSchema),
  postV3BlogsBlogIdPages: oc
    .route({
      method: 'POST',
      path: '/v3/blogs/{blogId}/pages',
      tags: ['pages'],
      description: 'Inserts a page.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        isDraft: z.stringbool().exactOptional(),
        author: z
          .object({
            displayName: z.string().meta({ description: 'The display name.' }).exactOptional(),
            id: z.string().meta({ description: 'The identifier of the creator.' }).exactOptional(),
            image: z
              .object({
                url: z.string().meta({ description: "The creator's avatar URL." }).exactOptional(),
              })
              .meta({ description: "The creator's avatar." })
              .exactOptional(),
            url: z
              .string()
              .meta({ description: "The URL of the creator's Profile page." })
              .exactOptional(),
          })
          .meta({ description: 'The author of this Page.' })
          .exactOptional(),
        blog: z
          .object({
            id: z
              .string()
              .meta({ description: 'The identifier of the blog containing this page.' })
              .exactOptional(),
          })
          .meta({ description: 'Data about the blog containing this Page.' })
          .exactOptional(),
        content: z
          .string()
          .meta({ description: 'The body content of this Page, in HTML.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'Etag of the resource.' }).exactOptional(),
        id: z.string().meta({ description: 'The identifier for this resource.' }).exactOptional(),
        kind: z
          .string()
          .meta({ description: 'The kind of this entity. Always blogger#page.' })
          .exactOptional(),
        published: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Page was published.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The API REST URL to fetch this resource from.' })
          .exactOptional(),
        status: z
          .enum(['LIVE', 'DRAFT', 'SOFT_TRASHED'])
          .meta({
            description: 'The status of the page for admin resources (either LIVE or DRAFT).',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'The title of this entity. This is the name displayed in the Admin user interface.',
          })
          .exactOptional(),
        trashed: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Page was trashed.' })
          .exactOptional(),
        updated: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Page was last updated.' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The URL that this Page is displayed at.' })
          .exactOptional(),
      }),
    )
    .output(PageSchema),
  getV3BlogsBlogIdPagesPageId: oc
    .route({
      method: 'GET',
      path: '/v3/blogs/{blogId}/pages/{pageId}',
      tags: ['pages'],
      description: 'Gets a page by blog id and page id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        pageId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(PageSchema),
  putV3BlogsBlogIdPagesPageId: oc
    .route({
      method: 'PUT',
      path: '/v3/blogs/{blogId}/pages/{pageId}',
      tags: ['pages'],
      description: 'Updates a page by blog id and page id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        pageId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        publish: z.stringbool().exactOptional(),
        revert: z.stringbool().exactOptional(),
        author: z
          .object({
            displayName: z.string().meta({ description: 'The display name.' }).exactOptional(),
            id: z.string().meta({ description: 'The identifier of the creator.' }).exactOptional(),
            image: z
              .object({
                url: z.string().meta({ description: "The creator's avatar URL." }).exactOptional(),
              })
              .meta({ description: "The creator's avatar." })
              .exactOptional(),
            url: z
              .string()
              .meta({ description: "The URL of the creator's Profile page." })
              .exactOptional(),
          })
          .meta({ description: 'The author of this Page.' })
          .exactOptional(),
        blog: z
          .object({
            id: z
              .string()
              .meta({ description: 'The identifier of the blog containing this page.' })
              .exactOptional(),
          })
          .meta({ description: 'Data about the blog containing this Page.' })
          .exactOptional(),
        content: z
          .string()
          .meta({ description: 'The body content of this Page, in HTML.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'Etag of the resource.' }).exactOptional(),
        id: z.string().meta({ description: 'The identifier for this resource.' }).exactOptional(),
        kind: z
          .string()
          .meta({ description: 'The kind of this entity. Always blogger#page.' })
          .exactOptional(),
        published: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Page was published.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The API REST URL to fetch this resource from.' })
          .exactOptional(),
        status: z
          .enum(['LIVE', 'DRAFT', 'SOFT_TRASHED'])
          .meta({
            description: 'The status of the page for admin resources (either LIVE or DRAFT).',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'The title of this entity. This is the name displayed in the Admin user interface.',
          })
          .exactOptional(),
        trashed: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Page was trashed.' })
          .exactOptional(),
        updated: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Page was last updated.' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The URL that this Page is displayed at.' })
          .exactOptional(),
      }),
    )
    .output(PageSchema),
  deleteV3BlogsBlogIdPagesPageId: oc
    .route({
      method: 'DELETE',
      path: '/v3/blogs/{blogId}/pages/{pageId}',
      tags: ['pages'],
      description: 'Deletes a page by blog id and page id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        pageId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        useTrash: z.stringbool().exactOptional(),
      }),
    ),
  patchV3BlogsBlogIdPagesPageId: oc
    .route({
      method: 'PATCH',
      path: '/v3/blogs/{blogId}/pages/{pageId}',
      tags: ['pages'],
      description: 'Patches a page.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        pageId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        publish: z.stringbool().exactOptional(),
        revert: z.stringbool().exactOptional(),
        author: z
          .object({
            displayName: z.string().meta({ description: 'The display name.' }).exactOptional(),
            id: z.string().meta({ description: 'The identifier of the creator.' }).exactOptional(),
            image: z
              .object({
                url: z.string().meta({ description: "The creator's avatar URL." }).exactOptional(),
              })
              .meta({ description: "The creator's avatar." })
              .exactOptional(),
            url: z
              .string()
              .meta({ description: "The URL of the creator's Profile page." })
              .exactOptional(),
          })
          .meta({ description: 'The author of this Page.' })
          .exactOptional(),
        blog: z
          .object({
            id: z
              .string()
              .meta({ description: 'The identifier of the blog containing this page.' })
              .exactOptional(),
          })
          .meta({ description: 'Data about the blog containing this Page.' })
          .exactOptional(),
        content: z
          .string()
          .meta({ description: 'The body content of this Page, in HTML.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'Etag of the resource.' }).exactOptional(),
        id: z.string().meta({ description: 'The identifier for this resource.' }).exactOptional(),
        kind: z
          .string()
          .meta({ description: 'The kind of this entity. Always blogger#page.' })
          .exactOptional(),
        published: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Page was published.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The API REST URL to fetch this resource from.' })
          .exactOptional(),
        status: z
          .enum(['LIVE', 'DRAFT', 'SOFT_TRASHED'])
          .meta({
            description: 'The status of the page for admin resources (either LIVE or DRAFT).',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'The title of this entity. This is the name displayed in the Admin user interface.',
          })
          .exactOptional(),
        trashed: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Page was trashed.' })
          .exactOptional(),
        updated: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Page was last updated.' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The URL that this Page is displayed at.' })
          .exactOptional(),
      }),
    )
    .output(PageSchema),
  postV3BlogsBlogIdPagesPageIdPublish: oc
    .route({
      method: 'POST',
      path: '/v3/blogs/{blogId}/pages/{pageId}/publish',
      tags: ['pages'],
      description: 'Publishes a page.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        pageId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PageSchema),
  postV3BlogsBlogIdPagesPageIdRevert: oc
    .route({
      method: 'POST',
      path: '/v3/blogs/{blogId}/pages/{pageId}/revert',
      tags: ['pages'],
      description: 'Reverts a published or scheduled page to draft state.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        pageId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PageSchema),
  getV3BlogsBlogIdPageviews: oc
    .route({
      method: 'GET',
      path: '/v3/blogs/{blogId}/pageviews',
      tags: ['pageViews'],
      description: 'Gets page views by blog id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        range: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', '30DAYS', '7DAYS'])),
          )
          .exactOptional(),
      }),
    )
    .output(PageviewsSchema),
  getV3BlogsBlogIdPosts: oc
    .route({
      method: 'GET',
      path: '/v3/blogs/{blogId}/posts',
      tags: ['posts'],
      description: 'Lists posts.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        fetchBodies: z.stringbool().exactOptional(),
        fetchImages: z.stringbool().exactOptional(),
        labels: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orderBy: z.enum(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']).exactOptional(),
        pageToken: z.string().exactOptional(),
        sortOption: z.enum(['SORT_OPTION_UNSPECIFIED', 'DESCENDING', 'ASCENDING']).exactOptional(),
        startDate: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(PostListSchema),
  postV3BlogsBlogIdPosts: oc
    .route({
      method: 'POST',
      path: '/v3/blogs/{blogId}/posts',
      tags: ['posts'],
      description: 'Inserts a post.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fetchBody: z.stringbool().exactOptional(),
        fetchImages: z.stringbool().exactOptional(),
        isDraft: z.stringbool().exactOptional(),
        author: z
          .object({
            displayName: z.string().meta({ description: 'The display name.' }).exactOptional(),
            id: z.string().meta({ description: 'The identifier of the creator.' }).exactOptional(),
            image: z
              .object({
                url: z.string().meta({ description: "The creator's avatar URL." }).exactOptional(),
              })
              .meta({ description: "The creator's avatar." })
              .exactOptional(),
            url: z
              .string()
              .meta({ description: "The URL of the creator's Profile page." })
              .exactOptional(),
          })
          .meta({ description: 'The author of this Post.' })
          .exactOptional(),
        blog: z
          .object({
            id: z
              .string()
              .meta({ description: 'The identifier of the Blog that contains this Post.' })
              .exactOptional(),
          })
          .meta({ description: 'Data about the blog containing this Post.' })
          .exactOptional(),
        content: z
          .string()
          .meta({ description: 'The content of the Post. May contain HTML markup.' })
          .exactOptional(),
        customMetaData: z
          .string()
          .meta({ description: 'The JSON meta-data for the Post.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'Etag of the resource.' }).exactOptional(),
        id: z.string().meta({ description: 'The identifier of this Post.' }).exactOptional(),
        images: z
          .array(z.object({ url: z.string().exactOptional() }))
          .meta({ description: 'Display image for the Post.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({ description: 'The kind of this entity. Always blogger#post.' })
          .exactOptional(),
        labels: z
          .array(z.string())
          .meta({ description: 'The list of labels this Post was tagged with.' })
          .exactOptional(),
        location: z
          .object({
            lat: z.number().meta({ description: "Location's latitude." }).exactOptional(),
            lng: z.number().meta({ description: "Location's longitude." }).exactOptional(),
            name: z.string().meta({ description: 'Location name.' }).exactOptional(),
            span: z
              .string()
              .meta({
                description: "Location's viewport span. Can be used when rendering a map preview.",
              })
              .exactOptional(),
          })
          .meta({ description: 'The location for geotagged posts.' })
          .exactOptional(),
        published: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Post was published.' })
          .exactOptional(),
        readerComments: z
          .enum(['ALLOW', 'DONT_ALLOW_SHOW_EXISTING', 'DONT_ALLOW_HIDE_EXISTING'])
          .meta({ description: 'Comment control and display setting for readers of this post.' })
          .exactOptional(),
        replies: z
          .object({
            items: z
              .array(CommentSchema)
              .meta({ description: 'The List of Comments for this Post.' })
              .exactOptional(),
            selfLink: z
              .string()
              .meta({ description: 'The URL of the comments on this post.' })
              .exactOptional(),
            totalItems: z
              .string()
              .meta({ description: 'The count of comments on this post.' })
              .exactOptional(),
          })
          .meta({ description: 'The container of comments on this Post.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The API REST URL to fetch this resource from.' })
          .exactOptional(),
        status: z
          .enum(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])
          .meta({ description: 'Status of the post. Only set for admin-level requests.' })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the Post.' }).exactOptional(),
        titleLink: z
          .string()
          .meta({ description: "The title link URL, similar to atom's related link." })
          .exactOptional(),
        trashed: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Post was last trashed.' })
          .exactOptional(),
        updated: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Post was last updated.' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The URL where this Post is displayed.' })
          .exactOptional(),
      }),
    )
    .output(PostSchema),
  getV3BlogsBlogIdPostsBypath: oc
    .route({
      method: 'GET',
      path: '/v3/blogs/{blogId}/posts/bypath',
      tags: ['posts'],
      description: 'Gets a post by path.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        maxComments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(PostSchema),
  getV3BlogsBlogIdPostsSearch: oc
    .route({
      method: 'GET',
      path: '/v3/blogs/{blogId}/posts/search',
      tags: ['posts'],
      description: 'Searches for posts matching given query terms in the specified blog.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        q: z.string(),
        fetchBodies: z.stringbool().exactOptional(),
        orderBy: z.enum(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']).exactOptional(),
      }),
    )
    .output(PostListSchema),
  getV3BlogsBlogIdPostsPostId: oc
    .route({
      method: 'GET',
      path: '/v3/blogs/{blogId}/posts/{postId}',
      tags: ['posts'],
      description: 'Gets a post by blog id and post id',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        postId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fetchBody: z.stringbool().exactOptional(),
        fetchImages: z.stringbool().exactOptional(),
        maxComments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(PostSchema),
  putV3BlogsBlogIdPostsPostId: oc
    .route({
      method: 'PUT',
      path: '/v3/blogs/{blogId}/posts/{postId}',
      tags: ['posts'],
      description: 'Updates a post by blog id and post id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        postId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fetchBody: z.stringbool().exactOptional(),
        fetchImages: z.stringbool().exactOptional(),
        maxComments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        publish: z.stringbool().exactOptional(),
        revert: z.stringbool().exactOptional(),
        author: z
          .object({
            displayName: z.string().meta({ description: 'The display name.' }).exactOptional(),
            id: z.string().meta({ description: 'The identifier of the creator.' }).exactOptional(),
            image: z
              .object({
                url: z.string().meta({ description: "The creator's avatar URL." }).exactOptional(),
              })
              .meta({ description: "The creator's avatar." })
              .exactOptional(),
            url: z
              .string()
              .meta({ description: "The URL of the creator's Profile page." })
              .exactOptional(),
          })
          .meta({ description: 'The author of this Post.' })
          .exactOptional(),
        blog: z
          .object({
            id: z
              .string()
              .meta({ description: 'The identifier of the Blog that contains this Post.' })
              .exactOptional(),
          })
          .meta({ description: 'Data about the blog containing this Post.' })
          .exactOptional(),
        content: z
          .string()
          .meta({ description: 'The content of the Post. May contain HTML markup.' })
          .exactOptional(),
        customMetaData: z
          .string()
          .meta({ description: 'The JSON meta-data for the Post.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'Etag of the resource.' }).exactOptional(),
        id: z.string().meta({ description: 'The identifier of this Post.' }).exactOptional(),
        images: z
          .array(z.object({ url: z.string().exactOptional() }))
          .meta({ description: 'Display image for the Post.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({ description: 'The kind of this entity. Always blogger#post.' })
          .exactOptional(),
        labels: z
          .array(z.string())
          .meta({ description: 'The list of labels this Post was tagged with.' })
          .exactOptional(),
        location: z
          .object({
            lat: z.number().meta({ description: "Location's latitude." }).exactOptional(),
            lng: z.number().meta({ description: "Location's longitude." }).exactOptional(),
            name: z.string().meta({ description: 'Location name.' }).exactOptional(),
            span: z
              .string()
              .meta({
                description: "Location's viewport span. Can be used when rendering a map preview.",
              })
              .exactOptional(),
          })
          .meta({ description: 'The location for geotagged posts.' })
          .exactOptional(),
        published: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Post was published.' })
          .exactOptional(),
        readerComments: z
          .enum(['ALLOW', 'DONT_ALLOW_SHOW_EXISTING', 'DONT_ALLOW_HIDE_EXISTING'])
          .meta({ description: 'Comment control and display setting for readers of this post.' })
          .exactOptional(),
        replies: z
          .object({
            items: z
              .array(CommentSchema)
              .meta({ description: 'The List of Comments for this Post.' })
              .exactOptional(),
            selfLink: z
              .string()
              .meta({ description: 'The URL of the comments on this post.' })
              .exactOptional(),
            totalItems: z
              .string()
              .meta({ description: 'The count of comments on this post.' })
              .exactOptional(),
          })
          .meta({ description: 'The container of comments on this Post.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The API REST URL to fetch this resource from.' })
          .exactOptional(),
        status: z
          .enum(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])
          .meta({ description: 'Status of the post. Only set for admin-level requests.' })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the Post.' }).exactOptional(),
        titleLink: z
          .string()
          .meta({ description: "The title link URL, similar to atom's related link." })
          .exactOptional(),
        trashed: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Post was last trashed.' })
          .exactOptional(),
        updated: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Post was last updated.' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The URL where this Post is displayed.' })
          .exactOptional(),
      }),
    )
    .output(PostSchema),
  deleteV3BlogsBlogIdPostsPostId: oc
    .route({
      method: 'DELETE',
      path: '/v3/blogs/{blogId}/posts/{postId}',
      tags: ['posts'],
      description: 'Deletes a post by blog id and post id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        postId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        useTrash: z.stringbool().exactOptional(),
      }),
    ),
  patchV3BlogsBlogIdPostsPostId: oc
    .route({
      method: 'PATCH',
      path: '/v3/blogs/{blogId}/posts/{postId}',
      tags: ['posts'],
      description: 'Patches a post.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        postId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fetchBody: z.stringbool().exactOptional(),
        fetchImages: z.stringbool().exactOptional(),
        maxComments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        publish: z.stringbool().exactOptional(),
        revert: z.stringbool().exactOptional(),
        author: z
          .object({
            displayName: z.string().meta({ description: 'The display name.' }).exactOptional(),
            id: z.string().meta({ description: 'The identifier of the creator.' }).exactOptional(),
            image: z
              .object({
                url: z.string().meta({ description: "The creator's avatar URL." }).exactOptional(),
              })
              .meta({ description: "The creator's avatar." })
              .exactOptional(),
            url: z
              .string()
              .meta({ description: "The URL of the creator's Profile page." })
              .exactOptional(),
          })
          .meta({ description: 'The author of this Post.' })
          .exactOptional(),
        blog: z
          .object({
            id: z
              .string()
              .meta({ description: 'The identifier of the Blog that contains this Post.' })
              .exactOptional(),
          })
          .meta({ description: 'Data about the blog containing this Post.' })
          .exactOptional(),
        content: z
          .string()
          .meta({ description: 'The content of the Post. May contain HTML markup.' })
          .exactOptional(),
        customMetaData: z
          .string()
          .meta({ description: 'The JSON meta-data for the Post.' })
          .exactOptional(),
        etag: z.string().meta({ description: 'Etag of the resource.' }).exactOptional(),
        id: z.string().meta({ description: 'The identifier of this Post.' }).exactOptional(),
        images: z
          .array(z.object({ url: z.string().exactOptional() }))
          .meta({ description: 'Display image for the Post.' })
          .exactOptional(),
        kind: z
          .string()
          .meta({ description: 'The kind of this entity. Always blogger#post.' })
          .exactOptional(),
        labels: z
          .array(z.string())
          .meta({ description: 'The list of labels this Post was tagged with.' })
          .exactOptional(),
        location: z
          .object({
            lat: z.number().meta({ description: "Location's latitude." }).exactOptional(),
            lng: z.number().meta({ description: "Location's longitude." }).exactOptional(),
            name: z.string().meta({ description: 'Location name.' }).exactOptional(),
            span: z
              .string()
              .meta({
                description: "Location's viewport span. Can be used when rendering a map preview.",
              })
              .exactOptional(),
          })
          .meta({ description: 'The location for geotagged posts.' })
          .exactOptional(),
        published: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Post was published.' })
          .exactOptional(),
        readerComments: z
          .enum(['ALLOW', 'DONT_ALLOW_SHOW_EXISTING', 'DONT_ALLOW_HIDE_EXISTING'])
          .meta({ description: 'Comment control and display setting for readers of this post.' })
          .exactOptional(),
        replies: z
          .object({
            items: z
              .array(CommentSchema)
              .meta({ description: 'The List of Comments for this Post.' })
              .exactOptional(),
            selfLink: z
              .string()
              .meta({ description: 'The URL of the comments on this post.' })
              .exactOptional(),
            totalItems: z
              .string()
              .meta({ description: 'The count of comments on this post.' })
              .exactOptional(),
          })
          .meta({ description: 'The container of comments on this Post.' })
          .exactOptional(),
        selfLink: z
          .string()
          .meta({ description: 'The API REST URL to fetch this resource from.' })
          .exactOptional(),
        status: z
          .enum(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])
          .meta({ description: 'Status of the post. Only set for admin-level requests.' })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the Post.' }).exactOptional(),
        titleLink: z
          .string()
          .meta({ description: "The title link URL, similar to atom's related link." })
          .exactOptional(),
        trashed: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Post was last trashed.' })
          .exactOptional(),
        updated: z
          .string()
          .meta({ description: 'RFC 3339 date-time when this Post was last updated.' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The URL where this Post is displayed.' })
          .exactOptional(),
      }),
    )
    .output(PostSchema),
  getV3BlogsBlogIdPostsPostIdComments: oc
    .route({
      method: 'GET',
      path: '/v3/blogs/{blogId}/posts/{postId}/comments',
      tags: ['comments'],
      description: 'Lists comments.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        postId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        fetchBodies: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        status: z.enum(['LIVE', 'EMPTIED', 'PENDING', 'SPAM']).exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(CommentListSchema),
  getV3BlogsBlogIdPostsPostIdCommentsCommentId: oc
    .route({
      method: 'GET',
      path: '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}',
      tags: ['comments'],
      description: 'Gets a comment by id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        postId: z.string(),
        commentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(CommentSchema),
  deleteV3BlogsBlogIdPostsPostIdCommentsCommentId: oc
    .route({
      method: 'DELETE',
      path: '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}',
      tags: ['comments'],
      description: 'Deletes a comment by blog id, post id and comment id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        postId: z.string(),
        commentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdApprove: oc
    .route({
      method: 'POST',
      path: '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}/approve',
      tags: ['comments'],
      description: 'Marks a comment as not spam by blog id, post id and comment id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        postId: z.string(),
        commentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CommentSchema),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontent: oc
    .route({
      method: 'POST',
      path: '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}/removecontent',
      tags: ['comments'],
      description: 'Removes the content of a comment by blog id, post id and comment id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        postId: z.string(),
        commentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CommentSchema),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdSpam: oc
    .route({
      method: 'POST',
      path: '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}/spam',
      tags: ['comments'],
      description: 'Marks a comment as spam by blog id, post id and comment id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        postId: z.string(),
        commentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CommentSchema),
  postV3BlogsBlogIdPostsPostIdPublish: oc
    .route({
      method: 'POST',
      path: '/v3/blogs/{blogId}/posts/{postId}/publish',
      tags: ['posts'],
      description: 'Publishes a post.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        postId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        publishDate: z.string().exactOptional(),
      }),
    )
    .output(PostSchema),
  postV3BlogsBlogIdPostsPostIdRevert: oc
    .route({
      method: 'POST',
      path: '/v3/blogs/{blogId}/posts/{postId}/revert',
      tags: ['posts'],
      description: 'Reverts a published or scheduled post to draft state.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        blogId: z.string(),
        postId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PostSchema),
  getV3UsersUserId: oc
    .route({
      method: 'GET',
      path: '/v3/users/{userId}',
      tags: ['users'],
      description: 'Gets one user by user_id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UserSchema),
  getV3UsersUserIdBlogs: oc
    .route({
      method: 'GET',
      path: '/v3/users/{userId}/blogs',
      tags: ['blogs'],
      description: 'Lists blogs by user.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fetchUserInfo: z.stringbool().exactOptional(),
        role: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['LIVE', 'DELETED'])),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(BlogListSchema),
  getV3UsersUserIdBlogsBlogId: oc
    .route({
      method: 'GET',
      path: '/v3/users/{userId}/blogs/{blogId}',
      tags: ['blogUserInfos'],
      description: 'Gets one blog and user info pair by blog id and user id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userId: z.string(),
        blogId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxPosts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(BlogUserInfoSchema),
  getV3UsersUserIdBlogsBlogIdPosts: oc
    .route({
      method: 'GET',
      path: '/v3/users/{userId}/blogs/{blogId}/posts',
      tags: ['postUserInfos'],
      description: 'Lists post and user info pairs.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userId: z.string(),
        blogId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        fetchBodies: z.stringbool().exactOptional(),
        labels: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orderBy: z.enum(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']).exactOptional(),
        pageToken: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])),
          )
          .exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(PostUserInfosListSchema),
  getV3UsersUserIdBlogsBlogIdPostsPostId: oc
    .route({
      method: 'GET',
      path: '/v3/users/{userId}/blogs/{blogId}/posts/{postId}',
      tags: ['postUserInfos'],
      description: 'Gets one post and user info pair, by post_id and user_id.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userId: z.string(),
        blogId: z.string(),
        postId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxComments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(PostUserInfoSchema),
}
