import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          url: Schema.String,
          view: Schema.optionalKey(
            Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          maxPosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          view: Schema.optionalKey(
            Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          endDate: Schema.optionalKey(Schema.String),
          fetchBodies: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['LIVE', 'EMPTIED', 'PENDING', 'SPAM'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          fetchBodies: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['LIVE', 'DRAFT', 'SOFT_TRASHED'])),
          ),
          view: Schema.optionalKey(
            Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          isDraft: Schema.optionalKey(Schema.Boolean),
          author: Schema.optionalKey(
            Schema.Struct({
              displayName: Schema.optionalKey(
                Schema.String.annotate({ description: 'The display name.' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The identifier of the creator.' }),
              ),
              image: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.annotate({ description: "The creator's avatar URL." }),
                  ),
                }).annotate({ description: "The creator's avatar." }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({ description: "The URL of the creator's Profile page." }),
              ),
            }).annotate({ description: 'The author of this Page.' }),
          ),
          blog: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The identifier of the blog containing this page.',
                }),
              ),
            }).annotate({ description: 'Data about the blog containing this Page.' }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({ description: 'The body content of this Page, in HTML.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identifier for this resource.' }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The kind of this entity. Always blogger#page.',
            }),
          ),
          published: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Page was published.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The API REST URL to fetch this resource from.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['LIVE', 'DRAFT', 'SOFT_TRASHED']).annotate({
              description: 'The status of the page for admin resources (either LIVE or DRAFT).',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The title of this entity. This is the name displayed in the Admin user interface.',
            }),
          ),
          trashed: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Page was trashed.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Page was last updated.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL that this Page is displayed at.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          pageId: Schema.String,
          view: Schema.optionalKey(
            Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          pageId: Schema.String,
          publish: Schema.optionalKey(Schema.Boolean),
          revert: Schema.optionalKey(Schema.Boolean),
          author: Schema.optionalKey(
            Schema.Struct({
              displayName: Schema.optionalKey(
                Schema.String.annotate({ description: 'The display name.' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The identifier of the creator.' }),
              ),
              image: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.annotate({ description: "The creator's avatar URL." }),
                  ),
                }).annotate({ description: "The creator's avatar." }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({ description: "The URL of the creator's Profile page." }),
              ),
            }).annotate({ description: 'The author of this Page.' }),
          ),
          blog: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The identifier of the blog containing this page.',
                }),
              ),
            }).annotate({ description: 'Data about the blog containing this Page.' }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({ description: 'The body content of this Page, in HTML.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identifier for this resource.' }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The kind of this entity. Always blogger#page.',
            }),
          ),
          published: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Page was published.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The API REST URL to fetch this resource from.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['LIVE', 'DRAFT', 'SOFT_TRASHED']).annotate({
              description: 'The status of the page for admin resources (either LIVE or DRAFT).',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The title of this entity. This is the name displayed in the Admin user interface.',
            }),
          ),
          trashed: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Page was trashed.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Page was last updated.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL that this Page is displayed at.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          pageId: Schema.String,
          useTrash: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          pageId: Schema.String,
          publish: Schema.optionalKey(Schema.Boolean),
          revert: Schema.optionalKey(Schema.Boolean),
          author: Schema.optionalKey(
            Schema.Struct({
              displayName: Schema.optionalKey(
                Schema.String.annotate({ description: 'The display name.' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The identifier of the creator.' }),
              ),
              image: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.annotate({ description: "The creator's avatar URL." }),
                  ),
                }).annotate({ description: "The creator's avatar." }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({ description: "The URL of the creator's Profile page." }),
              ),
            }).annotate({ description: 'The author of this Page.' }),
          ),
          blog: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The identifier of the blog containing this page.',
                }),
              ),
            }).annotate({ description: 'Data about the blog containing this Page.' }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({ description: 'The body content of this Page, in HTML.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identifier for this resource.' }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The kind of this entity. Always blogger#page.',
            }),
          ),
          published: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Page was published.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The API REST URL to fetch this resource from.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['LIVE', 'DRAFT', 'SOFT_TRASHED']).annotate({
              description: 'The status of the page for admin resources (either LIVE or DRAFT).',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The title of this entity. This is the name displayed in the Admin user interface.',
            }),
          ),
          trashed: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Page was trashed.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Page was last updated.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL that this Page is displayed at.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPagesPageIdPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          pageId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPagesPageIdRevert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          pageId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPageviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          range: Schema.optionalKey(Schema.Array(Schema.Literals(['all', '30DAYS', '7DAYS']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageviewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          endDate: Schema.optionalKey(Schema.String),
          fetchBodies: Schema.optionalKey(Schema.Boolean),
          fetchImages: Schema.optionalKey(Schema.Boolean),
          labels: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          orderBy: Schema.optionalKey(
            Schema.Literals(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          sortOption: Schema.optionalKey(
            Schema.Literals(['SORT_OPTION_UNSPECIFIED', 'DESCENDING', 'ASCENDING']),
          ),
          startDate: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])),
          ),
          view: Schema.optionalKey(
            Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          fetchBody: Schema.optionalKey(Schema.Boolean),
          fetchImages: Schema.optionalKey(Schema.Boolean),
          isDraft: Schema.optionalKey(Schema.Boolean),
          author: Schema.optionalKey(
            Schema.Struct({
              displayName: Schema.optionalKey(
                Schema.String.annotate({ description: 'The display name.' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The identifier of the creator.' }),
              ),
              image: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.annotate({ description: "The creator's avatar URL." }),
                  ),
                }).annotate({ description: "The creator's avatar." }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({ description: "The URL of the creator's Profile page." }),
              ),
            }).annotate({ description: 'The author of this Post.' }),
          ),
          blog: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The identifier of the Blog that contains this Post.',
                }),
              ),
            }).annotate({ description: 'Data about the blog containing this Post.' }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content of the Post. May contain HTML markup.',
            }),
          ),
          customMetaData: Schema.optionalKey(
            Schema.String.annotate({ description: 'The JSON meta-data for the Post.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identifier of this Post.' }),
          ),
          images: Schema.optionalKey(
            Schema.Array(Schema.Struct({ url: Schema.optionalKey(Schema.String) })).annotate({
              description: 'Display image for the Post.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The kind of this entity. Always blogger#post.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of labels this Post was tagged with.',
            }),
          ),
          location: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.annotate({ description: "Location's latitude." }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.annotate({ description: "Location's longitude." }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ description: 'Location name.' })),
              span: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Location's viewport span. Can be used when rendering a map preview.",
                }),
              ),
            }).annotate({ description: 'The location for geotagged posts.' }),
          ),
          published: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Post was published.',
            }),
          ),
          readerComments: Schema.optionalKey(
            Schema.Literals([
              'ALLOW',
              'DONT_ALLOW_SHOW_EXISTING',
              'DONT_ALLOW_HIDE_EXISTING',
            ]).annotate({
              description: 'Comment control and display setting for readers of this post.',
            }),
          ),
          replies: Schema.optionalKey(
            Schema.Struct({
              items: Schema.optionalKey(
                Schema.Array(CommentSchema).annotate({
                  description: 'The List of Comments for this Post.',
                }),
              ),
              selfLink: Schema.optionalKey(
                Schema.String.annotate({ description: 'The URL of the comments on this post.' }),
              ),
              totalItems: Schema.optionalKey(
                Schema.String.annotate({ description: 'The count of comments on this post.' }),
              ),
            }).annotate({ description: 'The container of comments on this Post.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The API REST URL to fetch this resource from.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED']).annotate({
              description: 'Status of the post. Only set for admin-level requests.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the Post.' }),
          ),
          titleLink: Schema.optionalKey(
            Schema.String.annotate({
              description: "The title link URL, similar to atom's related link.",
            }),
          ),
          trashed: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Post was last trashed.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Post was last updated.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL where this Post is displayed.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsBypath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          path: Schema.String,
          maxComments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          view: Schema.optionalKey(
            Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          q: Schema.String,
          fetchBodies: Schema.optionalKey(Schema.Boolean),
          orderBy: Schema.optionalKey(
            Schema.Literals(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          postId: Schema.String,
          fetchBody: Schema.optionalKey(Schema.Boolean),
          fetchImages: Schema.optionalKey(Schema.Boolean),
          maxComments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          view: Schema.optionalKey(
            Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          postId: Schema.String,
          fetchBody: Schema.optionalKey(Schema.Boolean),
          fetchImages: Schema.optionalKey(Schema.Boolean),
          maxComments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          publish: Schema.optionalKey(Schema.Boolean),
          revert: Schema.optionalKey(Schema.Boolean),
          author: Schema.optionalKey(
            Schema.Struct({
              displayName: Schema.optionalKey(
                Schema.String.annotate({ description: 'The display name.' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The identifier of the creator.' }),
              ),
              image: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.annotate({ description: "The creator's avatar URL." }),
                  ),
                }).annotate({ description: "The creator's avatar." }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({ description: "The URL of the creator's Profile page." }),
              ),
            }).annotate({ description: 'The author of this Post.' }),
          ),
          blog: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The identifier of the Blog that contains this Post.',
                }),
              ),
            }).annotate({ description: 'Data about the blog containing this Post.' }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content of the Post. May contain HTML markup.',
            }),
          ),
          customMetaData: Schema.optionalKey(
            Schema.String.annotate({ description: 'The JSON meta-data for the Post.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identifier of this Post.' }),
          ),
          images: Schema.optionalKey(
            Schema.Array(Schema.Struct({ url: Schema.optionalKey(Schema.String) })).annotate({
              description: 'Display image for the Post.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The kind of this entity. Always blogger#post.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of labels this Post was tagged with.',
            }),
          ),
          location: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.annotate({ description: "Location's latitude." }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.annotate({ description: "Location's longitude." }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ description: 'Location name.' })),
              span: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Location's viewport span. Can be used when rendering a map preview.",
                }),
              ),
            }).annotate({ description: 'The location for geotagged posts.' }),
          ),
          published: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Post was published.',
            }),
          ),
          readerComments: Schema.optionalKey(
            Schema.Literals([
              'ALLOW',
              'DONT_ALLOW_SHOW_EXISTING',
              'DONT_ALLOW_HIDE_EXISTING',
            ]).annotate({
              description: 'Comment control and display setting for readers of this post.',
            }),
          ),
          replies: Schema.optionalKey(
            Schema.Struct({
              items: Schema.optionalKey(
                Schema.Array(CommentSchema).annotate({
                  description: 'The List of Comments for this Post.',
                }),
              ),
              selfLink: Schema.optionalKey(
                Schema.String.annotate({ description: 'The URL of the comments on this post.' }),
              ),
              totalItems: Schema.optionalKey(
                Schema.String.annotate({ description: 'The count of comments on this post.' }),
              ),
            }).annotate({ description: 'The container of comments on this Post.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The API REST URL to fetch this resource from.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED']).annotate({
              description: 'Status of the post. Only set for admin-level requests.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the Post.' }),
          ),
          titleLink: Schema.optionalKey(
            Schema.String.annotate({
              description: "The title link URL, similar to atom's related link.",
            }),
          ),
          trashed: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Post was last trashed.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Post was last updated.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL where this Post is displayed.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          postId: Schema.String,
          useTrash: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          postId: Schema.String,
          fetchBody: Schema.optionalKey(Schema.Boolean),
          fetchImages: Schema.optionalKey(Schema.Boolean),
          maxComments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          publish: Schema.optionalKey(Schema.Boolean),
          revert: Schema.optionalKey(Schema.Boolean),
          author: Schema.optionalKey(
            Schema.Struct({
              displayName: Schema.optionalKey(
                Schema.String.annotate({ description: 'The display name.' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The identifier of the creator.' }),
              ),
              image: Schema.optionalKey(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.annotate({ description: "The creator's avatar URL." }),
                  ),
                }).annotate({ description: "The creator's avatar." }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({ description: "The URL of the creator's Profile page." }),
              ),
            }).annotate({ description: 'The author of this Post.' }),
          ),
          blog: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The identifier of the Blog that contains this Post.',
                }),
              ),
            }).annotate({ description: 'Data about the blog containing this Post.' }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content of the Post. May contain HTML markup.',
            }),
          ),
          customMetaData: Schema.optionalKey(
            Schema.String.annotate({ description: 'The JSON meta-data for the Post.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'Etag of the resource.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The identifier of this Post.' }),
          ),
          images: Schema.optionalKey(
            Schema.Array(Schema.Struct({ url: Schema.optionalKey(Schema.String) })).annotate({
              description: 'Display image for the Post.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The kind of this entity. Always blogger#post.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of labels this Post was tagged with.',
            }),
          ),
          location: Schema.optionalKey(
            Schema.Struct({
              lat: Schema.optionalKey(
                Schema.Number.annotate({ description: "Location's latitude." }),
              ),
              lng: Schema.optionalKey(
                Schema.Number.annotate({ description: "Location's longitude." }),
              ),
              name: Schema.optionalKey(Schema.String.annotate({ description: 'Location name.' })),
              span: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Location's viewport span. Can be used when rendering a map preview.",
                }),
              ),
            }).annotate({ description: 'The location for geotagged posts.' }),
          ),
          published: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Post was published.',
            }),
          ),
          readerComments: Schema.optionalKey(
            Schema.Literals([
              'ALLOW',
              'DONT_ALLOW_SHOW_EXISTING',
              'DONT_ALLOW_HIDE_EXISTING',
            ]).annotate({
              description: 'Comment control and display setting for readers of this post.',
            }),
          ),
          replies: Schema.optionalKey(
            Schema.Struct({
              items: Schema.optionalKey(
                Schema.Array(CommentSchema).annotate({
                  description: 'The List of Comments for this Post.',
                }),
              ),
              selfLink: Schema.optionalKey(
                Schema.String.annotate({ description: 'The URL of the comments on this post.' }),
              ),
              totalItems: Schema.optionalKey(
                Schema.String.annotate({ description: 'The count of comments on this post.' }),
              ),
            }).annotate({ description: 'The container of comments on this Post.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The API REST URL to fetch this resource from.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED']).annotate({
              description: 'Status of the post. Only set for admin-level requests.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the Post.' }),
          ),
          titleLink: Schema.optionalKey(
            Schema.String.annotate({
              description: "The title link URL, similar to atom's related link.",
            }),
          ),
          trashed: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Post was last trashed.',
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.annotate({
              description: 'RFC 3339 date-time when this Post was last updated.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URL where this Post is displayed.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsPostIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          postId: Schema.String,
          endDate: Schema.optionalKey(Schema.String),
          fetchBodies: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literals(['LIVE', 'EMPTIED', 'PENDING', 'SPAM'])),
          view: Schema.optionalKey(
            Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsPostIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          postId: Schema.String,
          commentId: Schema.String,
          view: Schema.optionalKey(
            Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BlogsBlogIdPostsPostIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          postId: Schema.String,
          commentId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdApprove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          postId: Schema.String,
          commentId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          postId: Schema.String,
          commentId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdSpam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          postId: Schema.String,
          commentId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          postId: Schema.String,
          publishDate: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdRevert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          blogId: Schema.String,
          postId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userId: Schema.String,
          fetchUserInfo: Schema.optionalKey(Schema.Boolean),
          role: Schema.optionalKey(
            Schema.Array(Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN'])),
          ),
          status: Schema.optionalKey(Schema.Array(Schema.Literals(['LIVE', 'DELETED']))),
          view: Schema.optionalKey(
            Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlogListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogsBlogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userId: Schema.String,
          blogId: Schema.String,
          maxPosts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlogUserInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogsBlogIdPosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userId: Schema.String,
          blogId: Schema.String,
          endDate: Schema.optionalKey(Schema.String),
          fetchBodies: Schema.optionalKey(Schema.Boolean),
          labels: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          orderBy: Schema.optionalKey(
            Schema.Literals(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])),
          ),
          view: Schema.optionalKey(
            Schema.Literals(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostUserInfosListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogsBlogIdPostsPostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userId: Schema.String,
          blogId: Schema.String,
          postId: Schema.String,
          maxComments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostUserInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
