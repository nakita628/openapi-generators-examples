import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        url: v.string(),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
      v.object({
        blogId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        maxPosts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
      v.object({
        blogId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        endDate: v.optional(v.string()),
        fetchBodies: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        startDate: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['LIVE', 'EMPTIED', 'PENDING', 'SPAM'])),
          ),
        ),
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
      v.object({
        blogId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        fetchBodies: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['LIVE', 'DRAFT', 'SOFT_TRASHED'])),
          ),
        ),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
      v.object({
        blogId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        isDraft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        author: v.optional(
          v.pipe(
            v.partial(
              v.object({
                displayName: v.pipe(v.string(), v.description('The display name.')),
                id: v.pipe(v.string(), v.description('The identifier of the creator.')),
                image: v.pipe(
                  v.partial(
                    v.object({
                      url: v.pipe(v.string(), v.description("The creator's avatar URL.")),
                    }),
                  ),
                  v.description("The creator's avatar."),
                ),
                url: v.pipe(v.string(), v.description("The URL of the creator's Profile page.")),
              }),
            ),
            v.description('The author of this Page.'),
          ),
        ),
        blog: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The identifier of the blog containing this page.'),
                ),
              }),
            ),
            v.description('Data about the blog containing this Page.'),
          ),
        ),
        content: v.optional(
          v.pipe(v.string(), v.description('The body content of this Page, in HTML.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of the resource.'))),
        id: v.optional(v.pipe(v.string(), v.description('The identifier for this resource.'))),
        kind: v.optional(
          v.pipe(v.string(), v.description('The kind of this entity. Always blogger#page.')),
        ),
        published: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Page was published.')),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The API REST URL to fetch this resource from.')),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['LIVE', 'DRAFT', 'SOFT_TRASHED']),
            v.description('The status of the page for admin resources (either LIVE or DRAFT).'),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The title of this entity. This is the name displayed in the Admin user interface.',
            ),
          ),
        ),
        trashed: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Page was trashed.')),
        ),
        updated: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Page was last updated.')),
        ),
        url: v.optional(
          v.pipe(v.string(), v.description('The URL that this Page is displayed at.')),
        ),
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
      v.object({
        blogId: v.string(),
        pageId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
      v.object({
        blogId: v.string(),
        pageId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        publish: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        revert: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        author: v.optional(
          v.pipe(
            v.partial(
              v.object({
                displayName: v.pipe(v.string(), v.description('The display name.')),
                id: v.pipe(v.string(), v.description('The identifier of the creator.')),
                image: v.pipe(
                  v.partial(
                    v.object({
                      url: v.pipe(v.string(), v.description("The creator's avatar URL.")),
                    }),
                  ),
                  v.description("The creator's avatar."),
                ),
                url: v.pipe(v.string(), v.description("The URL of the creator's Profile page.")),
              }),
            ),
            v.description('The author of this Page.'),
          ),
        ),
        blog: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The identifier of the blog containing this page.'),
                ),
              }),
            ),
            v.description('Data about the blog containing this Page.'),
          ),
        ),
        content: v.optional(
          v.pipe(v.string(), v.description('The body content of this Page, in HTML.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of the resource.'))),
        id: v.optional(v.pipe(v.string(), v.description('The identifier for this resource.'))),
        kind: v.optional(
          v.pipe(v.string(), v.description('The kind of this entity. Always blogger#page.')),
        ),
        published: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Page was published.')),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The API REST URL to fetch this resource from.')),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['LIVE', 'DRAFT', 'SOFT_TRASHED']),
            v.description('The status of the page for admin resources (either LIVE or DRAFT).'),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The title of this entity. This is the name displayed in the Admin user interface.',
            ),
          ),
        ),
        trashed: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Page was trashed.')),
        ),
        updated: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Page was last updated.')),
        ),
        url: v.optional(
          v.pipe(v.string(), v.description('The URL that this Page is displayed at.')),
        ),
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
      v.object({
        blogId: v.string(),
        pageId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        useTrash: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        blogId: v.string(),
        pageId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        publish: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        revert: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        author: v.optional(
          v.pipe(
            v.partial(
              v.object({
                displayName: v.pipe(v.string(), v.description('The display name.')),
                id: v.pipe(v.string(), v.description('The identifier of the creator.')),
                image: v.pipe(
                  v.partial(
                    v.object({
                      url: v.pipe(v.string(), v.description("The creator's avatar URL.")),
                    }),
                  ),
                  v.description("The creator's avatar."),
                ),
                url: v.pipe(v.string(), v.description("The URL of the creator's Profile page.")),
              }),
            ),
            v.description('The author of this Page.'),
          ),
        ),
        blog: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The identifier of the blog containing this page.'),
                ),
              }),
            ),
            v.description('Data about the blog containing this Page.'),
          ),
        ),
        content: v.optional(
          v.pipe(v.string(), v.description('The body content of this Page, in HTML.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of the resource.'))),
        id: v.optional(v.pipe(v.string(), v.description('The identifier for this resource.'))),
        kind: v.optional(
          v.pipe(v.string(), v.description('The kind of this entity. Always blogger#page.')),
        ),
        published: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Page was published.')),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The API REST URL to fetch this resource from.')),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['LIVE', 'DRAFT', 'SOFT_TRASHED']),
            v.description('The status of the page for admin resources (either LIVE or DRAFT).'),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The title of this entity. This is the name displayed in the Admin user interface.',
            ),
          ),
        ),
        trashed: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Page was trashed.')),
        ),
        updated: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Page was last updated.')),
        ),
        url: v.optional(
          v.pipe(v.string(), v.description('The URL that this Page is displayed at.')),
        ),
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
      v.object({
        blogId: v.string(),
        pageId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        blogId: v.string(),
        pageId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        blogId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        range: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', '30DAYS', '7DAYS'])),
          ),
        ),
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
      v.object({
        blogId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        endDate: v.optional(v.string()),
        fetchBodies: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fetchImages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        labels: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        orderBy: v.optional(v.picklist(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED'])),
        pageToken: v.optional(v.string()),
        sortOption: v.optional(v.picklist(['SORT_OPTION_UNSPECIFIED', 'DESCENDING', 'ASCENDING'])),
        startDate: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])),
          ),
        ),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
      v.object({
        blogId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        fetchBody: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fetchImages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        isDraft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        author: v.optional(
          v.pipe(
            v.partial(
              v.object({
                displayName: v.pipe(v.string(), v.description('The display name.')),
                id: v.pipe(v.string(), v.description('The identifier of the creator.')),
                image: v.pipe(
                  v.partial(
                    v.object({
                      url: v.pipe(v.string(), v.description("The creator's avatar URL.")),
                    }),
                  ),
                  v.description("The creator's avatar."),
                ),
                url: v.pipe(v.string(), v.description("The URL of the creator's Profile page.")),
              }),
            ),
            v.description('The author of this Post.'),
          ),
        ),
        blog: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The identifier of the Blog that contains this Post.'),
                ),
              }),
            ),
            v.description('Data about the blog containing this Post.'),
          ),
        ),
        content: v.optional(
          v.pipe(v.string(), v.description('The content of the Post. May contain HTML markup.')),
        ),
        customMetaData: v.optional(
          v.pipe(v.string(), v.description('The JSON meta-data for the Post.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of the resource.'))),
        id: v.optional(v.pipe(v.string(), v.description('The identifier of this Post.'))),
        images: v.optional(
          v.pipe(
            v.array(v.partial(v.object({ url: v.string() }))),
            v.description('Display image for the Post.'),
          ),
        ),
        kind: v.optional(
          v.pipe(v.string(), v.description('The kind of this entity. Always blogger#post.')),
        ),
        labels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The list of labels this Post was tagged with.'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.partial(
              v.object({
                lat: v.pipe(v.number(), v.description("Location's latitude.")),
                lng: v.pipe(v.number(), v.description("Location's longitude.")),
                name: v.pipe(v.string(), v.description('Location name.')),
                span: v.pipe(
                  v.string(),
                  v.description(
                    "Location's viewport span. Can be used when rendering a map preview.",
                  ),
                ),
              }),
            ),
            v.description('The location for geotagged posts.'),
          ),
        ),
        published: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Post was published.')),
        ),
        readerComments: v.optional(
          v.pipe(
            v.picklist(['ALLOW', 'DONT_ALLOW_SHOW_EXISTING', 'DONT_ALLOW_HIDE_EXISTING']),
            v.description('Comment control and display setting for readers of this post.'),
          ),
        ),
        replies: v.optional(
          v.pipe(
            v.partial(
              v.object({
                items: v.pipe(
                  v.array(CommentSchema),
                  v.description('The List of Comments for this Post.'),
                ),
                selfLink: v.pipe(
                  v.string(),
                  v.description('The URL of the comments on this post.'),
                ),
                totalItems: v.pipe(
                  v.string(),
                  v.description('The count of comments on this post.'),
                ),
              }),
            ),
            v.description('The container of comments on this Post.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The API REST URL to fetch this resource from.')),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED']),
            v.description('Status of the post. Only set for admin-level requests.'),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title of the Post.'))),
        titleLink: v.optional(
          v.pipe(v.string(), v.description("The title link URL, similar to atom's related link.")),
        ),
        trashed: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Post was last trashed.')),
        ),
        updated: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Post was last updated.')),
        ),
        url: v.optional(v.pipe(v.string(), v.description('The URL where this Post is displayed.'))),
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
      v.object({
        blogId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        maxComments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
      v.object({
        blogId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        q: v.string(),
        fetchBodies: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        orderBy: v.optional(v.picklist(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED'])),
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
      v.object({
        blogId: v.string(),
        postId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        fetchBody: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fetchImages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxComments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
      v.object({
        blogId: v.string(),
        postId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        fetchBody: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fetchImages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxComments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        publish: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        revert: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        author: v.optional(
          v.pipe(
            v.partial(
              v.object({
                displayName: v.pipe(v.string(), v.description('The display name.')),
                id: v.pipe(v.string(), v.description('The identifier of the creator.')),
                image: v.pipe(
                  v.partial(
                    v.object({
                      url: v.pipe(v.string(), v.description("The creator's avatar URL.")),
                    }),
                  ),
                  v.description("The creator's avatar."),
                ),
                url: v.pipe(v.string(), v.description("The URL of the creator's Profile page.")),
              }),
            ),
            v.description('The author of this Post.'),
          ),
        ),
        blog: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The identifier of the Blog that contains this Post.'),
                ),
              }),
            ),
            v.description('Data about the blog containing this Post.'),
          ),
        ),
        content: v.optional(
          v.pipe(v.string(), v.description('The content of the Post. May contain HTML markup.')),
        ),
        customMetaData: v.optional(
          v.pipe(v.string(), v.description('The JSON meta-data for the Post.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of the resource.'))),
        id: v.optional(v.pipe(v.string(), v.description('The identifier of this Post.'))),
        images: v.optional(
          v.pipe(
            v.array(v.partial(v.object({ url: v.string() }))),
            v.description('Display image for the Post.'),
          ),
        ),
        kind: v.optional(
          v.pipe(v.string(), v.description('The kind of this entity. Always blogger#post.')),
        ),
        labels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The list of labels this Post was tagged with.'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.partial(
              v.object({
                lat: v.pipe(v.number(), v.description("Location's latitude.")),
                lng: v.pipe(v.number(), v.description("Location's longitude.")),
                name: v.pipe(v.string(), v.description('Location name.')),
                span: v.pipe(
                  v.string(),
                  v.description(
                    "Location's viewport span. Can be used when rendering a map preview.",
                  ),
                ),
              }),
            ),
            v.description('The location for geotagged posts.'),
          ),
        ),
        published: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Post was published.')),
        ),
        readerComments: v.optional(
          v.pipe(
            v.picklist(['ALLOW', 'DONT_ALLOW_SHOW_EXISTING', 'DONT_ALLOW_HIDE_EXISTING']),
            v.description('Comment control and display setting for readers of this post.'),
          ),
        ),
        replies: v.optional(
          v.pipe(
            v.partial(
              v.object({
                items: v.pipe(
                  v.array(CommentSchema),
                  v.description('The List of Comments for this Post.'),
                ),
                selfLink: v.pipe(
                  v.string(),
                  v.description('The URL of the comments on this post.'),
                ),
                totalItems: v.pipe(
                  v.string(),
                  v.description('The count of comments on this post.'),
                ),
              }),
            ),
            v.description('The container of comments on this Post.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The API REST URL to fetch this resource from.')),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED']),
            v.description('Status of the post. Only set for admin-level requests.'),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title of the Post.'))),
        titleLink: v.optional(
          v.pipe(v.string(), v.description("The title link URL, similar to atom's related link.")),
        ),
        trashed: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Post was last trashed.')),
        ),
        updated: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Post was last updated.')),
        ),
        url: v.optional(v.pipe(v.string(), v.description('The URL where this Post is displayed.'))),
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
      v.object({
        blogId: v.string(),
        postId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        useTrash: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        blogId: v.string(),
        postId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        fetchBody: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fetchImages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxComments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        publish: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        revert: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        author: v.optional(
          v.pipe(
            v.partial(
              v.object({
                displayName: v.pipe(v.string(), v.description('The display name.')),
                id: v.pipe(v.string(), v.description('The identifier of the creator.')),
                image: v.pipe(
                  v.partial(
                    v.object({
                      url: v.pipe(v.string(), v.description("The creator's avatar URL.")),
                    }),
                  ),
                  v.description("The creator's avatar."),
                ),
                url: v.pipe(v.string(), v.description("The URL of the creator's Profile page.")),
              }),
            ),
            v.description('The author of this Post.'),
          ),
        ),
        blog: v.optional(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The identifier of the Blog that contains this Post.'),
                ),
              }),
            ),
            v.description('Data about the blog containing this Post.'),
          ),
        ),
        content: v.optional(
          v.pipe(v.string(), v.description('The content of the Post. May contain HTML markup.')),
        ),
        customMetaData: v.optional(
          v.pipe(v.string(), v.description('The JSON meta-data for the Post.')),
        ),
        etag: v.optional(v.pipe(v.string(), v.description('Etag of the resource.'))),
        id: v.optional(v.pipe(v.string(), v.description('The identifier of this Post.'))),
        images: v.optional(
          v.pipe(
            v.array(v.partial(v.object({ url: v.string() }))),
            v.description('Display image for the Post.'),
          ),
        ),
        kind: v.optional(
          v.pipe(v.string(), v.description('The kind of this entity. Always blogger#post.')),
        ),
        labels: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The list of labels this Post was tagged with.'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.partial(
              v.object({
                lat: v.pipe(v.number(), v.description("Location's latitude.")),
                lng: v.pipe(v.number(), v.description("Location's longitude.")),
                name: v.pipe(v.string(), v.description('Location name.')),
                span: v.pipe(
                  v.string(),
                  v.description(
                    "Location's viewport span. Can be used when rendering a map preview.",
                  ),
                ),
              }),
            ),
            v.description('The location for geotagged posts.'),
          ),
        ),
        published: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Post was published.')),
        ),
        readerComments: v.optional(
          v.pipe(
            v.picklist(['ALLOW', 'DONT_ALLOW_SHOW_EXISTING', 'DONT_ALLOW_HIDE_EXISTING']),
            v.description('Comment control and display setting for readers of this post.'),
          ),
        ),
        replies: v.optional(
          v.pipe(
            v.partial(
              v.object({
                items: v.pipe(
                  v.array(CommentSchema),
                  v.description('The List of Comments for this Post.'),
                ),
                selfLink: v.pipe(
                  v.string(),
                  v.description('The URL of the comments on this post.'),
                ),
                totalItems: v.pipe(
                  v.string(),
                  v.description('The count of comments on this post.'),
                ),
              }),
            ),
            v.description('The container of comments on this Post.'),
          ),
        ),
        selfLink: v.optional(
          v.pipe(v.string(), v.description('The API REST URL to fetch this resource from.')),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED']),
            v.description('Status of the post. Only set for admin-level requests.'),
          ),
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title of the Post.'))),
        titleLink: v.optional(
          v.pipe(v.string(), v.description("The title link URL, similar to atom's related link.")),
        ),
        trashed: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Post was last trashed.')),
        ),
        updated: v.optional(
          v.pipe(v.string(), v.description('RFC 3339 date-time when this Post was last updated.')),
        ),
        url: v.optional(v.pipe(v.string(), v.description('The URL where this Post is displayed.'))),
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
      v.object({
        blogId: v.string(),
        postId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        endDate: v.optional(v.string()),
        fetchBodies: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        startDate: v.optional(v.string()),
        status: v.optional(v.picklist(['LIVE', 'EMPTIED', 'PENDING', 'SPAM'])),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
      v.object({
        blogId: v.string(),
        postId: v.string(),
        commentId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
      v.object({
        blogId: v.string(),
        postId: v.string(),
        commentId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        blogId: v.string(),
        postId: v.string(),
        commentId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        blogId: v.string(),
        postId: v.string(),
        commentId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        blogId: v.string(),
        postId: v.string(),
        commentId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        blogId: v.string(),
        postId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        publishDate: v.optional(v.string()),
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
      v.object({
        blogId: v.string(),
        postId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        userId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        fetchUserInfo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['LIVE', 'DELETED'])),
          ),
        ),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
      v.object({
        userId: v.string(),
        blogId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        maxPosts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        userId: v.string(),
        blogId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        endDate: v.optional(v.string()),
        fetchBodies: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        labels: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        orderBy: v.optional(v.picklist(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED'])),
        pageToken: v.optional(v.string()),
        startDate: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])),
          ),
        ),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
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
      v.object({
        userId: v.string(),
        blogId: v.string(),
        postId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        maxComments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(PostUserInfoSchema),
}
