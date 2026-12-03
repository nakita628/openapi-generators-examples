import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3BlogsByurl: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        url: v.string(),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
      }),
    )
    .output(BlogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        maxPosts: v.optional(v.pipe(v.number(), v.integer())),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
      }),
    )
    .output(BlogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdComments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        endDate: v.optional(v.string()),
        fetchBodies: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        startDate: v.optional(v.string()),
        status: v.optional(v.array(v.picklist(['LIVE', 'EMPTIED', 'PENDING', 'SPAM']))),
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPages: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        fetchBodies: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        status: v.optional(v.array(v.picklist(['LIVE', 'DRAFT', 'SOFT_TRASHED']))),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
      }),
    )
    .output(PageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPages: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        isDraft: v.optional(v.boolean()),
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
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        pageId: v.string(),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        pageId: v.string(),
        publish: v.optional(v.boolean()),
        revert: v.optional(v.boolean()),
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
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        pageId: v.string(),
        useTrash: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        pageId: v.string(),
        publish: v.optional(v.boolean()),
        revert: v.optional(v.boolean()),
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
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPagesPageIdPublish: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        pageId: v.string(),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPagesPageIdRevert: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        pageId: v.string(),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPageviews: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        range: v.optional(v.array(v.picklist(['all', '30DAYS', '7DAYS']))),
      }),
    )
    .output(PageviewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPosts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        endDate: v.optional(v.string()),
        fetchBodies: v.optional(v.boolean()),
        fetchImages: v.optional(v.boolean()),
        labels: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        orderBy: v.optional(v.picklist(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED'])),
        pageToken: v.optional(v.string()),
        sortOption: v.optional(v.picklist(['SORT_OPTION_UNSPECIFIED', 'DESCENDING', 'ASCENDING'])),
        startDate: v.optional(v.string()),
        status: v.optional(v.array(v.picklist(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED']))),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
      }),
    )
    .output(PostListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPosts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        fetchBody: v.optional(v.boolean()),
        fetchImages: v.optional(v.boolean()),
        isDraft: v.optional(v.boolean()),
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
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsBypath: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        path: v.string(),
        maxComments: v.optional(v.pipe(v.number(), v.integer())),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
      }),
    )
    .output(PostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsSearch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        q: v.string(),
        fetchBodies: v.optional(v.boolean()),
        orderBy: v.optional(v.picklist(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED'])),
      }),
    )
    .output(PostListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        postId: v.string(),
        fetchBody: v.optional(v.boolean()),
        fetchImages: v.optional(v.boolean()),
        maxComments: v.optional(v.pipe(v.number(), v.integer())),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
      }),
    )
    .output(PostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        postId: v.string(),
        fetchBody: v.optional(v.boolean()),
        fetchImages: v.optional(v.boolean()),
        maxComments: v.optional(v.pipe(v.number(), v.integer())),
        publish: v.optional(v.boolean()),
        revert: v.optional(v.boolean()),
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
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        postId: v.string(),
        useTrash: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        postId: v.string(),
        fetchBody: v.optional(v.boolean()),
        fetchImages: v.optional(v.boolean()),
        maxComments: v.optional(v.pipe(v.number(), v.integer())),
        publish: v.optional(v.boolean()),
        revert: v.optional(v.boolean()),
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
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsPostIdComments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        postId: v.string(),
        endDate: v.optional(v.string()),
        fetchBodies: v.optional(v.boolean()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        startDate: v.optional(v.string()),
        status: v.optional(v.picklist(['LIVE', 'EMPTIED', 'PENDING', 'SPAM'])),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsPostIdCommentsCommentId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        postId: v.string(),
        commentId: v.string(),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
      }),
    )
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BlogsBlogIdPostsPostIdCommentsCommentId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        postId: v.string(),
        commentId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdApprove: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        postId: v.string(),
        commentId: v.string(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontent: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        postId: v.string(),
        commentId: v.string(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdSpam: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        postId: v.string(),
        commentId: v.string(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdPublish: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        postId: v.string(),
        publishDate: v.optional(v.string()),
      }),
    )
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdRevert: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        blogId: v.string(),
        postId: v.string(),
      }),
    )
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userId: v.string(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userId: v.string(),
        fetchUserInfo: v.optional(v.boolean()),
        role: v.optional(
          v.array(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
        ),
        status: v.optional(v.array(v.picklist(['LIVE', 'DELETED']))),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
      }),
    )
    .output(BlogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogsBlogId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userId: v.string(),
        blogId: v.string(),
        maxPosts: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(BlogUserInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogsBlogIdPosts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userId: v.string(),
        blogId: v.string(),
        endDate: v.optional(v.string()),
        fetchBodies: v.optional(v.boolean()),
        labels: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        orderBy: v.optional(v.picklist(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED'])),
        pageToken: v.optional(v.string()),
        startDate: v.optional(v.string()),
        status: v.optional(v.array(v.picklist(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED']))),
        view: v.optional(v.picklist(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
      }),
    )
    .output(PostUserInfosListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogsBlogIdPostsPostId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userId: v.string(),
        blogId: v.string(),
        postId: v.string(),
        maxComments: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PostUserInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
