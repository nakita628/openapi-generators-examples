import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3BlogsByurl: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        url: z.string(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(BlogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        maxPosts: z.int().exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(BlogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdComments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        endDate: z.string().exactOptional(),
        fetchBodies: z.boolean().exactOptional(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        status: z.array(z.enum(['LIVE', 'EMPTIED', 'PENDING', 'SPAM'])).exactOptional(),
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPages: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        fetchBodies: z.boolean().exactOptional(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        status: z.array(z.enum(['LIVE', 'DRAFT', 'SOFT_TRASHED'])).exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(PageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPages: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        isDraft: z.boolean().exactOptional(),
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
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        pageId: z.string(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        pageId: z.string(),
        publish: z.boolean().exactOptional(),
        revert: z.boolean().exactOptional(),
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
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        pageId: z.string(),
        useTrash: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3BlogsBlogIdPagesPageId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        pageId: z.string(),
        publish: z.boolean().exactOptional(),
        revert: z.boolean().exactOptional(),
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
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPagesPageIdPublish: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        pageId: z.string(),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPagesPageIdRevert: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        pageId: z.string(),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPageviews: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        range: z.array(z.enum(['all', '30DAYS', '7DAYS'])).exactOptional(),
      }),
    )
    .output(PageviewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPosts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        endDate: z.string().exactOptional(),
        fetchBodies: z.boolean().exactOptional(),
        fetchImages: z.boolean().exactOptional(),
        labels: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        orderBy: z.enum(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']).exactOptional(),
        pageToken: z.string().exactOptional(),
        sortOption: z.enum(['SORT_OPTION_UNSPECIFIED', 'DESCENDING', 'ASCENDING']).exactOptional(),
        startDate: z.string().exactOptional(),
        status: z.array(z.enum(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])).exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(PostListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPosts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        fetchBody: z.boolean().exactOptional(),
        fetchImages: z.boolean().exactOptional(),
        isDraft: z.boolean().exactOptional(),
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
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsBypath: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        path: z.string(),
        maxComments: z.int().exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(PostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsSearch: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        q: z.string(),
        fetchBodies: z.boolean().exactOptional(),
        orderBy: z.enum(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']).exactOptional(),
      }),
    )
    .output(PostListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        postId: z.string(),
        fetchBody: z.boolean().exactOptional(),
        fetchImages: z.boolean().exactOptional(),
        maxComments: z.int().exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(PostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        postId: z.string(),
        fetchBody: z.boolean().exactOptional(),
        fetchImages: z.boolean().exactOptional(),
        maxComments: z.int().exactOptional(),
        publish: z.boolean().exactOptional(),
        revert: z.boolean().exactOptional(),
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
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        postId: z.string(),
        useTrash: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV3BlogsBlogIdPostsPostId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        postId: z.string(),
        fetchBody: z.boolean().exactOptional(),
        fetchImages: z.boolean().exactOptional(),
        maxComments: z.int().exactOptional(),
        publish: z.boolean().exactOptional(),
        revert: z.boolean().exactOptional(),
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
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsPostIdComments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        postId: z.string(),
        endDate: z.string().exactOptional(),
        fetchBodies: z.boolean().exactOptional(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        status: z.enum(['LIVE', 'EMPTIED', 'PENDING', 'SPAM']).exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3BlogsBlogIdPostsPostIdCommentsCommentId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        postId: z.string(),
        commentId: z.string(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3BlogsBlogIdPostsPostIdCommentsCommentId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        postId: z.string(),
        commentId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdApprove: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        postId: z.string(),
        commentId: z.string(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontent: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        postId: z.string(),
        commentId: z.string(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdCommentsCommentIdSpam: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        postId: z.string(),
        commentId: z.string(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdPublish: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        postId: z.string(),
        publishDate: z.string().exactOptional(),
      }),
    )
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3BlogsBlogIdPostsPostIdRevert: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        blogId: z.string(),
        postId: z.string(),
      }),
    )
    .output(PostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
        fetchUserInfo: z.boolean().exactOptional(),
        role: z
          .array(z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']))
          .exactOptional(),
        status: z.array(z.enum(['LIVE', 'DELETED'])).exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(BlogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogsBlogId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
        blogId: z.string(),
        maxPosts: z.int().exactOptional(),
      }),
    )
    .output(BlogUserInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogsBlogIdPosts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
        blogId: z.string(),
        endDate: z.string().exactOptional(),
        fetchBodies: z.boolean().exactOptional(),
        labels: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        orderBy: z.enum(['ORDER_BY_UNSPECIFIED', 'PUBLISHED', 'UPDATED']).exactOptional(),
        pageToken: z.string().exactOptional(),
        startDate: z.string().exactOptional(),
        status: z.array(z.enum(['LIVE', 'DRAFT', 'SCHEDULED', 'SOFT_TRASHED'])).exactOptional(),
        view: z.enum(['VIEW_TYPE_UNSPECIFIED', 'READER', 'AUTHOR', 'ADMIN']).exactOptional(),
      }),
    )
    .output(PostUserInfosListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3UsersUserIdBlogsBlogIdPostsPostId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
        blogId: z.string(),
        postId: z.string(),
        maxComments: z.int().exactOptional(),
      }),
    )
    .output(PostUserInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
