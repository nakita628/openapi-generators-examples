import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BatchInputBlogPostSchema,
  BatchInputStringSchema,
  BatchResponseBlogPostSchema,
  BlogPostLanguageCloneRequestVNextSchema,
  BlogPostSchema,
  BlogPostVersionSchema,
  CollectionResponseWithTotalBlogPostForwardPagingSchema,
  CollectionResponseWithTotalBlogPostVersionSchema,
  ContentCloneRequestVNextSchema,
  ContentLanguageVariationSchema,
  ContentScheduleRequestVNextSchema,
  CursorPagedResultBlogAuthorLongSchema,
  CursorPagedResultBlogPostLongSchema,
  CursorPagedResultTagLongSchema,
  DetachFromLangGroupRequestVNextSchema,
  LayoutSectionSchema,
  PublicAccessRuleSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  UpdateLanguagesRequestVNextSchema,
} from './components'

export const contract = {
  getCmsBlogs202609AuthorsCursor: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/authors/cursor',
      tags: ['Basic'],
      summary: 'List Authors',
      description:
        'Retrieve a list of blog authors using various query parameters to filter and sort the results. This endpoint supports pagination and can return archived authors if specified.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CursorPagedResultBlogAuthorLongSchema),
  getCmsBlogs202609AuthorsCursorQuery: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/authors/cursor/query',
      tags: ['Basic'],
      summary: 'Query authors',
      description:
        'Retrieve a list of blog authors with optional filters for creation and update timestamps. This endpoint supports pagination and sorting, allowing you to efficiently manage large datasets of authors.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CursorPagedResultBlogAuthorLongSchema),
  getCmsBlogs202609Posts: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/posts',
      tags: ['Basic'],
      summary: 'Get all posts',
      description:
        'Retrieve all blog posts, with paging and filtering options. This method would be useful for an integration that ingests posts and suggests edits.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalBlogPostForwardPagingSchema),
  postCmsBlogs202609Posts: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts',
      tags: ['Basic'],
      summary: 'Create a new post',
      description: 'Create a new blog post, specifying its content in the request body.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(BlogPostSchema)
    .output(BlogPostSchema),
  postCmsBlogs202609PostsBatchArchive: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/batch/archive',
      tags: ['Batch'],
      summary: 'Delete a batch of blog posts',
      description:
        'Delete a blog post by ID. \nNote: This is not the same as the in-app `archive` function. To perform a dashboard `archive` send an normal update with the `archivedInDashboard` field set to `true`.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(BatchInputStringSchema),
  postCmsBlogs202609PostsBatchCreate: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/batch/create',
      tags: ['Batch'],
      summary: 'Create a batch of blog posts',
      description: 'Create a batch of blog posts, specifying their content in the request body.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(BatchInputBlogPostSchema)
    .output(BatchResponseBlogPostSchema),
  postCmsBlogs202609PostsBatchRead: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/batch/read',
      tags: ['Batch'],
      summary: 'Retrieve a batch of Blog Posts',
      description: 'Retrieve a batch of blog posts by ID. identified in the request body.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        inputs: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ description: 'Strings to input.', examples: [null] }),
      }),
    )
    .output(BatchResponseBlogPostSchema),
  postCmsBlogs202609PostsBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/batch/update',
      tags: ['Batch'],
      summary: 'Update a batch of Blog Posts',
      description: 'Update a batch of blog posts.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        inputs: z
          .array(z.object({}).meta({ examples: [null] }))
          .meta({ description: 'JSON nodes to input.', examples: [null] }),
      }),
    )
    .output(BatchResponseBlogPostSchema),
  postCmsBlogs202609PostsClone: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/clone',
      tags: ['Basic'],
      summary: 'Clone a blog post',
      description: 'Clone a blog post, making a copy of it in a new blog post.',
      successDescription: 'successful operation',
    })
    .input(ContentCloneRequestVNextSchema)
    .output(BlogPostSchema),
  getCmsBlogs202609PostsCursor: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/posts/cursor',
      tags: ['Basic'],
      summary: 'List posts',
      description:
        'Retrieve a list of blog posts with optional filtering and sorting capabilities. This endpoint supports pagination and allows you to specify date ranges for creation and update times, as well as sorting preferences. It is useful for obtaining an overview of blog posts, including archived ones if desired.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CursorPagedResultBlogPostLongSchema),
  getCmsBlogs202609PostsCursorQuery: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/posts/cursor/query',
      tags: ['Basic'],
      summary: 'Query Posts',
      description:
        'Retrieve blog posts from the HubSpot CMS using various query parameters to filter and sort the results. This endpoint supports pagination and allows you to specify date ranges for creation and updates, as well as sorting options. It is useful for fetching a list of posts with specific criteria, such as posts created after a certain date or posts that have been archived.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CursorPagedResultBlogPostLongSchema),
  postCmsBlogs202609PostsMultiLanguageAttachToLangGroup: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/multi-language/attach-to-lang-group',
      tags: ['Multi-language'],
      summary: 'Attach post to a multi-language group',
      description:
        'Attach a blog post to a [multi-language group](https://developers.hubspot.com/docs/guides/cms/content/multi-language-content).',
      successStatus: 201,
    })
    .input(AttachToLangPrimaryRequestVNextSchema),
  postCmsBlogs202609PostsMultiLanguageCreateLanguageVariation: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/multi-language/create-language-variation',
      tags: ['Multi-language'],
      summary: 'Create a language variation',
      description: 'Create a new language variation from an existing blog post',
      successDescription: 'successful operation',
    })
    .input(BlogPostLanguageCloneRequestVNextSchema)
    .output(BlogPostSchema),
  postCmsBlogs202609PostsMultiLanguageDetachFromLangGroup: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/multi-language/detach-from-lang-group',
      tags: ['Multi-language'],
      summary: 'Detach post from a multi-language group',
      description:
        'Detach a blog post from a [multi-language group](https://developers.hubspot.com/docs/guides/cms/content/multi-language-content).',
      successStatus: 201,
    })
    .input(DetachFromLangGroupRequestVNextSchema),
  putCmsBlogs202609PostsMultiLanguageSetNewLangPrimary: oc
    .route({
      method: 'PUT',
      path: '/cms/blogs/2026-09/posts/multi-language/set-new-lang-primary',
      tags: ['Multi-language'],
      summary: 'Set a new primary language',
      description:
        'Set the primary language of a [multi-language group](https://developers.hubspot.com/docs/guides/cms/content/multi-language-content) to the language of the provided post (specified as an ID in the request body)',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(SetNewLanguagePrimaryRequestVNextSchema),
  postCmsBlogs202609PostsMultiLanguageUpdateLanguages: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/multi-language/update-languages',
      tags: ['Multi-language'],
      summary: 'Update languages of multi-language group',
      description:
        'Explicitly set new languages for each post in a [multi-language group](https://developers.hubspot.com/docs/guides/cms/content/multi-language-content).',
      successStatus: 201,
    })
    .input(UpdateLanguagesRequestVNextSchema),
  postCmsBlogs202609PostsSchedule: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/schedule',
      tags: ['Basic'],
      summary: 'Schedule a post to be published',
      description: 'Schedule a blog post to be published at a specified time.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(ContentScheduleRequestVNextSchema),
  getCmsBlogs202609PostsObjectId: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/posts/{objectId}',
      tags: ['Basic'],
      summary: 'Retrieve a blog post',
      description: 'Retrieve a blog post by the post ID.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(BlogPostSchema),
  deleteCmsBlogs202609PostsObjectId: oc
    .route({
      method: 'DELETE',
      path: '/cms/blogs/2026-09/posts/{objectId}',
      tags: ['Basic'],
      summary: 'Delete a blog post',
      description: 'Delete a blog post by ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
  patchCmsBlogs202609PostsObjectId: oc
    .route({
      method: 'PATCH',
      path: '/cms/blogs/2026-09/posts/{objectId}',
      tags: ['Basic'],
      summary: 'Update a post',
      description:
        'Partially updates a single blog post by ID. You only need to specify the values that you want to update.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        abStatus: z
          .enum([
            'automated_loser_variant',
            'automated_master',
            'automated_variant',
            'loser_variant',
            'mab_master',
            'mab_variant',
            'master',
            'variant',
          ])
          .meta({
            description:
              'The status of the AB test associated with this blog post, if applicable\n\nAvailable options: automated_loser_variant, automated_master, automated_variant, loser_variant, mab_master, mab_variant, master, variant',
            examples: [null],
          }),
        abTestId: z
          .string()
          .meta({
            description: 'The ID of the AB test associated with this page, if applicable',
            examples: [null],
          }),
        archivedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The timestamp (ISO8601 format) when this Blog Post was deleted.',
            examples: [null],
          }),
        archivedInDashboard: z
          .boolean()
          .meta({
            description:
              'If True, the post will not show up in your dashboard, although the post could still be live.',
            examples: [null],
          }),
        attachedStylesheets: z
          .array(
            z
              .record(z.string(), z.object({}).meta({ examples: [null] }))
              .meta({ examples: [null] }),
          )
          .meta({
            description:
              'List of stylesheets to attach to this blog post. These stylesheets are attached to just this page. Order of precedence is bottom to top, just like in the HTML.',
            examples: [null],
          }),
        authorName: z
          .string()
          .meta({
            description: 'The name of the user that updated this Blog Post.',
            examples: [null],
          }),
        blogAuthorId: z
          .string()
          .meta({
            description: 'The ID of the Blog Author associated with this Blog Post.',
            examples: [null],
          }),
        campaign: z
          .string()
          .meta({
            description: 'The GUID of the marketing campaign this Blog Post is a part of.',
            examples: [null],
          }),
        categoryId: z
          .int32()
          .meta({
            description: 'ID of the type of object this is. Should always .',
            examples: [null],
          }),
        contentGroupId: z
          .string()
          .meta({
            description: 'The ID of the parent Blog this Blog Post is associated with.',
            examples: [null],
          }),
        contentTypeCategory: z
          .enum([
            '0',
            '1',
            '10',
            '11',
            '12',
            '13',
            '14',
            '15',
            '16',
            '17',
            '18',
            '19',
            '2',
            '20',
            '21',
            '22',
            '3',
            '4',
            '5',
            '6',
            '7',
            '8',
            '9',
          ])
          .meta({
            description: 'An ENUM descibing the type of this object. Should always be BLOG_POST.',
            examples: [null],
          }),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp (ISO8601 format) when this Blog Post was created.',
            examples: [null],
          }),
        createdById: z
          .string()
          .meta({
            description: 'The ID of the user that created this Blog Post.',
            examples: [null],
          }),
        currentState: z
          .enum([
            'AGENT_GENERATED',
            'AUTOMATED',
            'AUTOMATED_AB',
            'AUTOMATED_AB_VARIANT',
            'AUTOMATED_DRAFT',
            'AUTOMATED_DRAFT_AB',
            'AUTOMATED_DRAFT_ABVARIANT',
            'AUTOMATED_FOR_FORM',
            'AUTOMATED_FOR_FORM_BUFFER',
            'AUTOMATED_FOR_FORM_DRAFT',
            'AUTOMATED_FOR_FORM_LEGACY',
            'AUTOMATED_LOSER_ABVARIANT',
            'AUTOMATED_SENDING',
            'BLOG_EMAIL_DRAFT',
            'BLOG_EMAIL_PUBLISHED',
            'DRAFT',
            'DRAFT_AB',
            'DRAFT_AB_VARIANT',
            'ERROR',
            'LOSER_AB_VARIANT',
            'PAGE_STUB',
            'PRE_PROCESSING',
            'PROCESSING',
            'PUBLISHED',
            'PUBLISHED_AB',
            'PUBLISHED_AB_VARIANT',
            'PUBLISHED_OR_SCHEDULED',
            'RSS_TO_EMAIL_DRAFT',
            'RSS_TO_EMAIL_PUBLISHED',
            'SCHEDULED',
            'SCHEDULED_AB',
            'SCHEDULED_OR_PUBLISHED',
          ])
          .meta({
            description:
              'A generated ENUM descibing the current state of this Blog Post. Should always match state.',
            examples: [null],
          }),
        currentlyPublished: z
          .boolean()
          .meta({ description: 'Whether the post is published (true or false)', examples: [null] }),
        domain: z
          .string()
          .meta({
            description:
              'The domain this Blog Post will resolve to. If null, the Blog Post will default to the domain of the ParentBlog.',
            examples: [null],
          }),
        dynamicPageDataSourceId: z
          .string()
          .meta({
            description: 'The identifier for the data source used by the dynamic page.',
            examples: [null],
          }),
        dynamicPageDataSourceType: z
          .int32()
          .meta({
            description: 'The type of data source used by the dynamic page.',
            examples: [null],
          }),
        dynamicPageHubDbTableId: z
          .string()
          .meta({
            description: 'The ID of the HubDB table this Blog Post references, if applicable',
            examples: [null],
          }),
        enableDomainStylesheets: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the styles from the template should be applied.',
            examples: [null],
          }),
        enableGoogleAmpOutputOverride: z
          .boolean()
          .meta({
            description: 'Boolean to allow overriding the AMP settings for the blog.',
            examples: [null],
          }),
        enableLayoutStylesheets: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the styles from the template should be applied.',
            examples: [null],
          }),
        featuredImage: z
          .string()
          .meta({ description: 'The featuredImage of this Blog Post.', examples: [null] }),
        featuredImageAltText: z
          .string()
          .meta({ description: 'Alt Text of the featuredImage.', examples: [null] }),
        folderId: z
          .string()
          .meta({ description: 'Unique identifier of associated folder', examples: [null] }),
        footerHtml: z
          .string()
          .meta({
            description:
              'Custom HTML for embed codes, javascript that should be placed before the </body> tag of the page.',
            examples: [null],
          }),
        headHtml: z
          .string()
          .meta({
            description:
              'Custom HTML for embed codes, javascript, etc. that goes in the <head> tag of the page.',
            examples: [null],
          }),
        htmlTitle: z
          .string()
          .meta({ description: 'The html title of this Blog Post.', examples: [null] }),
        id: z.string().meta({ description: 'The unique ID of the Blog Post.', examples: [null] }),
        includeDefaultCustomCss: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the Primary CSS Files should be applied.',
            examples: [null],
          }),
        language: z
          .enum([
            'aa',
            'ab',
            'ae',
            'af',
            'af-na',
            'af-za',
            'agq',
            'agq-cm',
            'ak',
            'ak-gh',
            'am',
            'am-et',
            'an',
            'ann',
            'ann-ng',
            'ar',
            'ar-001',
            'ar-ae',
            'ar-bh',
            'ar-dj',
            'ar-dz',
            'ar-eg',
            'ar-eh',
            'ar-er',
            'ar-il',
            'ar-iq',
            'ar-jo',
            'ar-km',
            'ar-kw',
            'ar-lb',
            'ar-ly',
            'ar-ma',
            'ar-mr',
            'ar-om',
            'ar-ps',
            'ar-qa',
            'ar-sa',
            'ar-sd',
            'ar-so',
            'ar-ss',
            'ar-sy',
            'ar-td',
            'ar-tn',
            'ar-ye',
            'as',
            'as-in',
            'asa',
            'asa-tz',
            'ast',
            'ast-es',
            'av',
            'ay',
            'az',
            'az-az',
            'ba',
            'bal',
            'bal-pk',
            'bas',
            'bas-cm',
            'be',
            'be-by',
            'bem',
            'bem-zm',
            'bez',
            'bez-tz',
            'bg',
            'bg-bg',
            'bgc',
            'bgc-in',
            'bho',
            'bho-in',
            'bi',
            'blo',
            'blo-bj',
            'bm',
            'bm-ml',
            'bn',
            'bn-bd',
            'bn-in',
            'bo',
            'bo-cn',
            'bo-in',
            'br',
            'br-fr',
            'brx',
            'brx-in',
            'bs',
            'bs-ba',
            'ca',
            'ca-ad',
            'ca-es',
            'ca-fr',
            'ca-it',
            'ccp',
            'ccp-bd',
            'ccp-in',
            'ce',
            'ce-ru',
            'ceb',
            'ceb-ph',
            'cgg',
            'cgg-ug',
            'ch',
            'chr',
            'chr-us',
            'ckb',
            'ckb-iq',
            'ckb-ir',
            'co',
            'cr',
            'cs',
            'cs-cz',
            'csw',
            'csw-ca',
            'cu',
            'cu-ru',
            'cv',
            'cv-ru',
            'cy',
            'cy-gb',
            'da',
            'da-dk',
            'da-gl',
            'dav',
            'dav-ke',
            'de',
            'de-at',
            'de-be',
            'de-ch',
            'de-de',
            'de-gr',
            'de-it',
            'de-li',
            'de-lu',
            'dje',
            'dje-ne',
            'doi',
            'doi-in',
            'dsb',
            'dsb-de',
            'dua',
            'dua-cm',
            'dv',
            'dyo',
            'dyo-sn',
            'dz',
            'dz-bt',
            'ebu',
            'ebu-ke',
            'ee',
            'ee-gh',
            'ee-tg',
            'el',
            'el-cy',
            'el-gr',
            'en',
            'en-001',
            'en-150',
            'en-ae',
            'en-ag',
            'en-ai',
            'en-as',
            'en-at',
            'en-au',
            'en-bb',
            'en-be',
            'en-bi',
            'en-bm',
            'en-bs',
            'en-bw',
            'en-bz',
            'en-ca',
            'en-cc',
            'en-ch',
            'en-ck',
            'en-cm',
            'en-cn',
            'en-cx',
            'en-cy',
            'en-cz',
            'en-de',
            'en-dg',
            'en-dk',
            'en-dm',
            'en-ee',
            'en-eg',
            'en-er',
            'en-es',
            'en-fi',
            'en-fj',
            'en-fk',
            'en-fm',
            'en-fr',
            'en-gb',
            'en-gd',
            'en-gg',
            'en-gh',
            'en-gi',
            'en-gm',
            'en-gs',
            'en-gu',
            'en-gy',
            'en-hk',
            'en-hu',
            'en-id',
            'en-ie',
            'en-il',
            'en-im',
            'en-in',
            'en-io',
            'en-it',
            'en-je',
            'en-jm',
            'en-ke',
            'en-ki',
            'en-kn',
            'en-ky',
            'en-lc',
            'en-lr',
            'en-ls',
            'en-lu',
            'en-mg',
            'en-mh',
            'en-mo',
            'en-mp',
            'en-ms',
            'en-mt',
            'en-mu',
            'en-mv',
            'en-mw',
            'en-mx',
            'en-my',
            'en-na',
            'en-nf',
            'en-ng',
            'en-nl',
            'en-no',
            'en-nr',
            'en-nu',
            'en-nz',
            'en-pg',
            'en-ph',
            'en-pk',
            'en-pl',
            'en-pn',
            'en-pr',
            'en-pt',
            'en-pw',
            'en-ro',
            'en-rw',
            'en-sb',
            'en-sc',
            'en-sd',
            'en-se',
            'en-sg',
            'en-sh',
            'en-si',
            'en-sk',
            'en-sl',
            'en-ss',
            'en-sx',
            'en-sz',
            'en-tc',
            'en-th',
            'en-tk',
            'en-tn',
            'en-to',
            'en-tt',
            'en-tv',
            'en-tz',
            'en-ug',
            'en-um',
            'en-us',
            'en-vc',
            'en-vg',
            'en-vi',
            'en-vn',
            'en-vu',
            'en-ws',
            'en-za',
            'en-zm',
            'en-zw',
            'eo',
            'eo-001',
            'es',
            'es-419',
            'es-ar',
            'es-bo',
            'es-br',
            'es-bz',
            'es-cl',
            'es-co',
            'es-cr',
            'es-cu',
            'es-do',
            'es-ea',
            'es-ec',
            'es-es',
            'es-gq',
            'es-gt',
            'es-hn',
            'es-ic',
            'es-mx',
            'es-ni',
            'es-pa',
            'es-pe',
            'es-ph',
            'es-pr',
            'es-py',
            'es-sv',
            'es-us',
            'es-uy',
            'es-ve',
            'et',
            'et-ee',
            'eu',
            'eu-es',
            'ewo',
            'ewo-cm',
            'fa',
            'fa-af',
            'fa-ir',
            'ff',
            'ff-bf',
            'ff-cm',
            'ff-gh',
            'ff-gm',
            'ff-gn',
            'ff-gw',
            'ff-lr',
            'ff-mr',
            'ff-ne',
            'ff-ng',
            'ff-sl',
            'ff-sn',
            'fi',
            'fi-fi',
            'fil',
            'fil-ph',
            'fj',
            'fo',
            'fo-dk',
            'fo-fo',
            'fr',
            'fr-be',
            'fr-bf',
            'fr-bi',
            'fr-bj',
            'fr-bl',
            'fr-ca',
            'fr-cd',
            'fr-cf',
            'fr-cg',
            'fr-ch',
            'fr-ci',
            'fr-cm',
            'fr-dj',
            'fr-dz',
            'fr-fr',
            'fr-ga',
            'fr-gf',
            'fr-gn',
            'fr-gp',
            'fr-gq',
            'fr-ht',
            'fr-km',
            'fr-lu',
            'fr-ma',
            'fr-mc',
            'fr-mf',
            'fr-mg',
            'fr-ml',
            'fr-mq',
            'fr-mr',
            'fr-mu',
            'fr-nc',
            'fr-ne',
            'fr-pf',
            'fr-pm',
            'fr-re',
            'fr-rw',
            'fr-sc',
            'fr-sn',
            'fr-sy',
            'fr-td',
            'fr-tg',
            'fr-tn',
            'fr-vu',
            'fr-wf',
            'fr-yt',
            'frr',
            'frr-de',
            'fur',
            'fur-it',
            'fy',
            'fy-nl',
            'ga',
            'ga-gb',
            'ga-ie',
            'gaa',
            'gaa-gh',
            'gd',
            'gd-gb',
            'gl',
            'gl-es',
            'gn',
            'gsw',
            'gsw-ch',
            'gsw-fr',
            'gsw-li',
            'gu',
            'gu-in',
            'guz',
            'guz-ke',
            'gv',
            'gv-im',
            'ha',
            'ha-gh',
            'ha-ne',
            'ha-ng',
            'haw',
            'haw-us',
            'he',
            'he-il',
            'hi',
            'hi-in',
            'hmn',
            'ho',
            'hr',
            'hr-ba',
            'hr-hr',
            'hsb',
            'hsb-de',
            'ht',
            'ht-ht',
            'hu',
            'hu-hu',
            'hy',
            'hy-am',
            'hz',
            'ia',
            'ia-001',
            'id',
            'id-id',
            'ie',
            'ie-ee',
            'ig',
            'ig-ng',
            'ii',
            'ii-cn',
            'ik',
            'io',
            'is',
            'is-is',
            'it',
            'it-ch',
            'it-it',
            'it-sm',
            'it-va',
            'iu',
            'ja',
            'ja-jp',
            'jgo',
            'jgo-cm',
            'jmc',
            'jmc-tz',
            'jv',
            'jv-id',
            'ka',
            'ka-ge',
            'kab',
            'kab-dz',
            'kam',
            'kam-ke',
            'kar',
            'kde',
            'kde-tz',
            'kea',
            'kea-cv',
            'kg',
            'kgp',
            'kgp-br',
            'kh',
            'khq',
            'khq-ml',
            'ki',
            'ki-ke',
            'kj',
            'kk',
            'kk-kz',
            'kkj',
            'kkj-cm',
            'kl',
            'kl-gl',
            'kln',
            'kln-ke',
            'km',
            'km-kh',
            'kn',
            'kn-in',
            'ko',
            'ko-cn',
            'ko-kp',
            'ko-kr',
            'kok',
            'kok-in',
            'kr',
            'ks',
            'ks-in',
            'ksb',
            'ksb-tz',
            'ksf',
            'ksf-cm',
            'ksh',
            'ksh-de',
            'ku',
            'ku-tr',
            'kv',
            'kw',
            'kw-gb',
            'kxv',
            'kxv-in',
            'ky',
            'ky-kg',
            'la',
            'lag',
            'lag-tz',
            'lb',
            'lb-lu',
            'lg',
            'lg-ug',
            'li',
            'lij',
            'lij-it',
            'lkt',
            'lkt-us',
            'lmo',
            'lmo-it',
            'ln',
            'ln-ao',
            'ln-cd',
            'ln-cf',
            'ln-cg',
            'lo',
            'lo-la',
            'lrc',
            'lrc-iq',
            'lrc-ir',
            'lt',
            'lt-lt',
            'lu',
            'lu-cd',
            'luo',
            'luo-ke',
            'luy',
            'luy-ke',
            'lv',
            'lv-lv',
            'mai',
            'mai-in',
            'mas',
            'mas-ke',
            'mas-tz',
            'mdf',
            'mdf-ru',
            'mer',
            'mer-ke',
            'mfe',
            'mfe-mu',
            'mg',
            'mg-mg',
            'mgh',
            'mgh-mz',
            'mgo',
            'mgo-cm',
            'mh',
            'mi',
            'mi-nz',
            'mk',
            'mk-mk',
            'ml',
            'ml-in',
            'mn',
            'mn-mn',
            'mni',
            'mni-in',
            'mr',
            'mr-in',
            'ms',
            'ms-bn',
            'ms-id',
            'ms-my',
            'ms-sg',
            'mt',
            'mt-mt',
            'mua',
            'mua-cm',
            'my',
            'my-mm',
            'mzn',
            'mzn-ir',
            'na',
            'naq',
            'naq-na',
            'nb',
            'nb-no',
            'nb-sj',
            'nd',
            'nd-zw',
            'nds',
            'nds-de',
            'nds-nl',
            'ne',
            'ne-in',
            'ne-np',
            'ng',
            'nl',
            'nl-aw',
            'nl-be',
            'nl-bq',
            'nl-ch',
            'nl-cw',
            'nl-lu',
            'nl-nl',
            'nl-sr',
            'nl-sx',
            'nmg',
            'nmg-cm',
            'nn',
            'nn-no',
            'nnh',
            'nnh-cm',
            'no',
            'no-no',
            'nqo',
            'nqo-gn',
            'nr',
            'nso',
            'nso-za',
            'nus',
            'nus-ss',
            'nv',
            'ny',
            'nyn',
            'nyn-ug',
            'oc',
            'oc-es',
            'oc-fr',
            'oj',
            'om',
            'om-et',
            'om-ke',
            'or',
            'or-in',
            'os',
            'os-ge',
            'os-ru',
            'pa',
            'pa-in',
            'pa-pk',
            'pcm',
            'pcm-ng',
            'pi',
            'pis',
            'pis-sb',
            'pl',
            'pl-pl',
            'prg',
            'prg-001',
            'ps',
            'ps-af',
            'ps-pk',
            'pt',
            'pt-ao',
            'pt-br',
            'pt-ch',
            'pt-cv',
            'pt-gq',
            'pt-gw',
            'pt-lu',
            'pt-mo',
            'pt-mz',
            'pt-pt',
            'pt-st',
            'pt-tl',
            'qu',
            'qu-bo',
            'qu-ec',
            'qu-pe',
            'raj',
            'raj-in',
            'rm',
            'rm-ch',
            'rn',
            'rn-bi',
            'ro',
            'ro-md',
            'ro-ro',
            'rof',
            'rof-tz',
            'ru',
            'ru-by',
            'ru-kg',
            'ru-kz',
            'ru-md',
            'ru-ru',
            'ru-ua',
            'rw',
            'rw-rw',
            'rwk',
            'rwk-tz',
            'sa',
            'sa-in',
            'sah',
            'sah-ru',
            'saq',
            'saq-ke',
            'sat',
            'sat-in',
            'sbp',
            'sbp-tz',
            'sc',
            'sc-it',
            'sd',
            'sd-in',
            'sd-pk',
            'se',
            'se-fi',
            'se-no',
            'se-se',
            'seh',
            'seh-mz',
            'ses',
            'ses-ml',
            'sg',
            'sg-cf',
            'shi',
            'shi-ma',
            'si',
            'si-lk',
            'sk',
            'sk-sk',
            'sl',
            'sl-si',
            'sm',
            'smn',
            'smn-fi',
            'sms',
            'sms-fi',
            'sn',
            'sn-zw',
            'so',
            'so-dj',
            'so-et',
            'so-ke',
            'so-so',
            'sq',
            'sq-al',
            'sq-mk',
            'sq-xk',
            'sr',
            'sr-ba',
            'sr-cs',
            'sr-me',
            'sr-rs',
            'sr-xk',
            'ss',
            'st',
            'st-ls',
            'st-za',
            'su',
            'su-id',
            'sv',
            'sv-ax',
            'sv-fi',
            'sv-se',
            'sw',
            'sw-cd',
            'sw-ke',
            'sw-tz',
            'sw-ug',
            'sy',
            'syr',
            'syr-iq',
            'syr-sy',
            'szl',
            'szl-pl',
            'ta',
            'ta-in',
            'ta-lk',
            'ta-my',
            'ta-sg',
            'te',
            'te-in',
            'teo',
            'teo-ke',
            'teo-ug',
            'tg',
            'tg-tj',
            'th',
            'th-th',
            'ti',
            'ti-er',
            'ti-et',
            'tk',
            'tk-tm',
            'tl',
            'tn',
            'tn-bw',
            'tn-za',
            'to',
            'to-to',
            'tok',
            'tok-001',
            'tr',
            'tr-cy',
            'tr-tr',
            'ts',
            'tt',
            'tt-ru',
            'tw',
            'twq',
            'twq-ne',
            'ty',
            'tzm',
            'tzm-ma',
            'ug',
            'ug-cn',
            'uk',
            'uk-ua',
            'ur',
            'ur-in',
            'ur-pk',
            'uz',
            'uz-af',
            'uz-uz',
            'vai',
            'vai-lr',
            've',
            'vec',
            'vec-it',
            'vi',
            'vi-vn',
            'vmw',
            'vmw-mz',
            'vo',
            'vo-001',
            'vun',
            'vun-tz',
            'wa',
            'wae',
            'wae-ch',
            'wo',
            'wo-sn',
            'xh',
            'xh-za',
            'xnr',
            'xnr-in',
            'xog',
            'xog-ug',
            'yav',
            'yav-cm',
            'yi',
            'yi-001',
            'yi-ua',
            'yo',
            'yo-bj',
            'yo-ng',
            'yrl',
            'yrl-br',
            'yrl-co',
            'yrl-ve',
            'yue',
            'yue-cn',
            'yue-hk',
            'yue-mo',
            'za',
            'za-cn',
            'zgh',
            'zgh-ma',
            'zh',
            'zh-cn',
            'zh-hans',
            'zh-hant',
            'zh-hk',
            'zh-mo',
            'zh-my',
            'zh-sg',
            'zh-tw',
            'zu',
            'zu-za',
          ])
          .meta({
            description:
              'The explicitly defined ISO 639 language code of the Blog Post. If null, the Blog Post will default to the language of the ParentBlog.',
            examples: [null],
          }),
        layoutSections: z
          .record(z.string(), LayoutSectionSchema)
          .meta({
            description: 'A structure detailing the layout sections of the blog post.',
            examples: [null],
          }),
        linkRelCanonicalUrl: z
          .string()
          .meta({
            description:
              'Optional override to set the URL to be used in the rel=canonical link tag on the page.',
            examples: [null],
          }),
        mabExperimentId: z
          .string()
          .meta({ description: 'Unique identifier of the MAB Experiment', examples: [null] }),
        metaDescription: z
          .string()
          .meta({
            description: 'A description that goes in <meta> tag on the page.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({ description: 'The internal name of the Blog Post.', examples: [null] }),
        pageExpiryDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The date at which this blog post should expire and begin redirecting to another url or page.',
            examples: [null],
          }),
        pageExpiryEnabled: z
          .boolean()
          .meta({
            description:
              'Boolean describing if the page expiration feature is enabled for this blog post.',
            examples: [null],
          }),
        pageExpiryRedirectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The ID of another page this blog post's url should redirect to once this blog post expires. Should only set this or pageExpiryRedirectUrl.",
            examples: [null],
          }),
        pageExpiryRedirectUrl: z
          .string()
          .meta({
            description:
              "The URL this blog post's url should redirect to once it expires. Should only set this or pageExpiryRedirectId.",
            examples: [null],
          }),
        password: z
          .string()
          .meta({
            description:
              'Set this to create a password protected page. Entering the password will be required to view the page.',
            examples: [null],
          }),
        postBody: z
          .string()
          .meta({ description: 'The HTML of the main post body.', examples: [null] }),
        postSummary: z
          .string()
          .meta({
            description: 'The summary of the blog post that will appear on the main listing page.',
            examples: [null],
          }),
        publicAccessRules: z
          .array(PublicAccessRuleSchema)
          .meta({
            description: 'Rules for require member registration to access private content.',
            examples: [null],
          }),
        publicAccessRulesEnabled: z
          .boolean()
          .meta({
            description: 'Boolean to determine whether or not to respect publicAccessRules.',
            examples: [null],
          }),
        publishDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date (ISO8601 format) the blog post is to be published at.',
            examples: [null],
          }),
        publishImmediately: z
          .boolean()
          .meta({
            description:
              'Set this to true if you want to be published immediately when the schedule publish endpoint is called, and to ignore the publish_date setting.',
            examples: [null],
          }),
        publishedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the blog post was published, in ISO 8601 format.',
            examples: [null],
          }),
        rssBody: z
          .string()
          .meta({
            description: 'The contents of the RSS body for this Blog Post.',
            examples: [null],
          }),
        rssSummary: z
          .string()
          .meta({
            description: 'The contents of the RSS summary for this Blog Post.',
            examples: [null],
          }),
        slug: z
          .string()
          .meta({
            description:
              'The path of the this blog post. This field is appended to the domain to construct the url of this post.',
            examples: [null],
          }),
        state: z
          .string()
          .max(25)
          .meta({
            description: 'An ENUM descibing the current state of this Blog Post.',
            examples: [null],
          }),
        tagIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [null] }),
          )
          .meta({
            description: 'List of IDs for the tags associated with this Blog Post.',
            examples: [null],
          }),
        themeSettingsValues: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description: 'A collection of settings specific to the theme applied to the blog post.',
            examples: [null],
          }),
        translatedFromId: z
          .string()
          .meta({
            description: 'ID of the primary blog post this object was translated from.',
            examples: [null],
          }),
        translations: z
          .record(z.string(), ContentLanguageVariationSchema)
          .meta({
            description:
              'A map of translations for the blog post, each associated with a specific language variation.',
            examples: [null],
          }),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp (ISO8601 format) when this Blog Post was updated.',
            examples: [null],
          }),
        updatedById: z
          .string()
          .meta({
            description: 'The ID of the user that updated this Blog Post.',
            examples: [null],
          }),
        url: z
          .string()
          .meta({
            description: 'A generated field representing the URL of this blog post.',
            examples: [null],
          }),
        useFeaturedImage: z
          .boolean()
          .meta({
            description: 'Boolean to determine if this post should use a featuredImage.',
            examples: [null],
          }),
        widgetContainers: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description:
              'A data structure containing the data for all the modules inside the containers for this post. This will only be populated if the page has widget containers.',
            examples: [null],
          }),
        widgets: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description: 'A data structure containing the data for all the modules for this page.',
            examples: [null],
          }),
      }),
    )
    .output(BlogPostSchema),
  getCmsBlogs202609PostsObjectIdDraft: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/posts/{objectId}/draft',
      tags: ['Basic'],
      summary: 'Retrieve the full draft version of the Blog Post',
      description: 'Retrieve the full draft version of a blog post.',
      successDescription: 'successful operation',
    })
    .input(z.object({ objectId: z.string().meta({ examples: [null] }) }))
    .output(BlogPostSchema),
  patchCmsBlogs202609PostsObjectIdDraft: oc
    .route({
      method: 'PATCH',
      path: '/cms/blogs/2026-09/posts/{objectId}/draft',
      tags: ['Basic'],
      summary: 'Update the draft of a post',
      description:
        'Partially updates the draft version of a single blog post by ID. You only need to specify the values that you want to update.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        abStatus: z
          .enum([
            'automated_loser_variant',
            'automated_master',
            'automated_variant',
            'loser_variant',
            'mab_master',
            'mab_variant',
            'master',
            'variant',
          ])
          .meta({
            description:
              'The status of the AB test associated with this blog post, if applicable\n\nAvailable options: automated_loser_variant, automated_master, automated_variant, loser_variant, mab_master, mab_variant, master, variant',
            examples: [null],
          }),
        abTestId: z
          .string()
          .meta({
            description: 'The ID of the AB test associated with this page, if applicable',
            examples: [null],
          }),
        archivedAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The timestamp (ISO8601 format) when this Blog Post was deleted.',
            examples: [null],
          }),
        archivedInDashboard: z
          .boolean()
          .meta({
            description:
              'If True, the post will not show up in your dashboard, although the post could still be live.',
            examples: [null],
          }),
        attachedStylesheets: z
          .array(
            z
              .record(z.string(), z.object({}).meta({ examples: [null] }))
              .meta({ examples: [null] }),
          )
          .meta({
            description:
              'List of stylesheets to attach to this blog post. These stylesheets are attached to just this page. Order of precedence is bottom to top, just like in the HTML.',
            examples: [null],
          }),
        authorName: z
          .string()
          .meta({
            description: 'The name of the user that updated this Blog Post.',
            examples: [null],
          }),
        blogAuthorId: z
          .string()
          .meta({
            description: 'The ID of the Blog Author associated with this Blog Post.',
            examples: [null],
          }),
        campaign: z
          .string()
          .meta({
            description: 'The GUID of the marketing campaign this Blog Post is a part of.',
            examples: [null],
          }),
        categoryId: z
          .int32()
          .meta({
            description: 'ID of the type of object this is. Should always .',
            examples: [null],
          }),
        contentGroupId: z
          .string()
          .meta({
            description: 'The ID of the parent Blog this Blog Post is associated with.',
            examples: [null],
          }),
        contentTypeCategory: z
          .enum([
            '0',
            '1',
            '10',
            '11',
            '12',
            '13',
            '14',
            '15',
            '16',
            '17',
            '18',
            '19',
            '2',
            '20',
            '21',
            '22',
            '3',
            '4',
            '5',
            '6',
            '7',
            '8',
            '9',
          ])
          .meta({
            description: 'An ENUM descibing the type of this object. Should always be BLOG_POST.',
            examples: [null],
          }),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp (ISO8601 format) when this Blog Post was created.',
            examples: [null],
          }),
        createdById: z
          .string()
          .meta({
            description: 'The ID of the user that created this Blog Post.',
            examples: [null],
          }),
        currentState: z
          .enum([
            'AGENT_GENERATED',
            'AUTOMATED',
            'AUTOMATED_AB',
            'AUTOMATED_AB_VARIANT',
            'AUTOMATED_DRAFT',
            'AUTOMATED_DRAFT_AB',
            'AUTOMATED_DRAFT_ABVARIANT',
            'AUTOMATED_FOR_FORM',
            'AUTOMATED_FOR_FORM_BUFFER',
            'AUTOMATED_FOR_FORM_DRAFT',
            'AUTOMATED_FOR_FORM_LEGACY',
            'AUTOMATED_LOSER_ABVARIANT',
            'AUTOMATED_SENDING',
            'BLOG_EMAIL_DRAFT',
            'BLOG_EMAIL_PUBLISHED',
            'DRAFT',
            'DRAFT_AB',
            'DRAFT_AB_VARIANT',
            'ERROR',
            'LOSER_AB_VARIANT',
            'PAGE_STUB',
            'PRE_PROCESSING',
            'PROCESSING',
            'PUBLISHED',
            'PUBLISHED_AB',
            'PUBLISHED_AB_VARIANT',
            'PUBLISHED_OR_SCHEDULED',
            'RSS_TO_EMAIL_DRAFT',
            'RSS_TO_EMAIL_PUBLISHED',
            'SCHEDULED',
            'SCHEDULED_AB',
            'SCHEDULED_OR_PUBLISHED',
          ])
          .meta({
            description:
              'A generated ENUM descibing the current state of this Blog Post. Should always match state.',
            examples: [null],
          }),
        currentlyPublished: z
          .boolean()
          .meta({ description: 'Whether the post is published (true or false)', examples: [null] }),
        domain: z
          .string()
          .meta({
            description:
              'The domain this Blog Post will resolve to. If null, the Blog Post will default to the domain of the ParentBlog.',
            examples: [null],
          }),
        dynamicPageDataSourceId: z
          .string()
          .meta({
            description: 'The identifier for the data source used by the dynamic page.',
            examples: [null],
          }),
        dynamicPageDataSourceType: z
          .int32()
          .meta({
            description: 'The type of data source used by the dynamic page.',
            examples: [null],
          }),
        dynamicPageHubDbTableId: z
          .string()
          .meta({
            description: 'The ID of the HubDB table this Blog Post references, if applicable',
            examples: [null],
          }),
        enableDomainStylesheets: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the styles from the template should be applied.',
            examples: [null],
          }),
        enableGoogleAmpOutputOverride: z
          .boolean()
          .meta({
            description: 'Boolean to allow overriding the AMP settings for the blog.',
            examples: [null],
          }),
        enableLayoutStylesheets: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the styles from the template should be applied.',
            examples: [null],
          }),
        featuredImage: z
          .string()
          .meta({ description: 'The featuredImage of this Blog Post.', examples: [null] }),
        featuredImageAltText: z
          .string()
          .meta({ description: 'Alt Text of the featuredImage.', examples: [null] }),
        folderId: z
          .string()
          .meta({ description: 'Unique identifier of associated folder', examples: [null] }),
        footerHtml: z
          .string()
          .meta({
            description:
              'Custom HTML for embed codes, javascript that should be placed before the </body> tag of the page.',
            examples: [null],
          }),
        headHtml: z
          .string()
          .meta({
            description:
              'Custom HTML for embed codes, javascript, etc. that goes in the <head> tag of the page.',
            examples: [null],
          }),
        htmlTitle: z
          .string()
          .meta({ description: 'The html title of this Blog Post.', examples: [null] }),
        id: z.string().meta({ description: 'The unique ID of the Blog Post.', examples: [null] }),
        includeDefaultCustomCss: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the Primary CSS Files should be applied.',
            examples: [null],
          }),
        language: z
          .enum([
            'aa',
            'ab',
            'ae',
            'af',
            'af-na',
            'af-za',
            'agq',
            'agq-cm',
            'ak',
            'ak-gh',
            'am',
            'am-et',
            'an',
            'ann',
            'ann-ng',
            'ar',
            'ar-001',
            'ar-ae',
            'ar-bh',
            'ar-dj',
            'ar-dz',
            'ar-eg',
            'ar-eh',
            'ar-er',
            'ar-il',
            'ar-iq',
            'ar-jo',
            'ar-km',
            'ar-kw',
            'ar-lb',
            'ar-ly',
            'ar-ma',
            'ar-mr',
            'ar-om',
            'ar-ps',
            'ar-qa',
            'ar-sa',
            'ar-sd',
            'ar-so',
            'ar-ss',
            'ar-sy',
            'ar-td',
            'ar-tn',
            'ar-ye',
            'as',
            'as-in',
            'asa',
            'asa-tz',
            'ast',
            'ast-es',
            'av',
            'ay',
            'az',
            'az-az',
            'ba',
            'bal',
            'bal-pk',
            'bas',
            'bas-cm',
            'be',
            'be-by',
            'bem',
            'bem-zm',
            'bez',
            'bez-tz',
            'bg',
            'bg-bg',
            'bgc',
            'bgc-in',
            'bho',
            'bho-in',
            'bi',
            'blo',
            'blo-bj',
            'bm',
            'bm-ml',
            'bn',
            'bn-bd',
            'bn-in',
            'bo',
            'bo-cn',
            'bo-in',
            'br',
            'br-fr',
            'brx',
            'brx-in',
            'bs',
            'bs-ba',
            'ca',
            'ca-ad',
            'ca-es',
            'ca-fr',
            'ca-it',
            'ccp',
            'ccp-bd',
            'ccp-in',
            'ce',
            'ce-ru',
            'ceb',
            'ceb-ph',
            'cgg',
            'cgg-ug',
            'ch',
            'chr',
            'chr-us',
            'ckb',
            'ckb-iq',
            'ckb-ir',
            'co',
            'cr',
            'cs',
            'cs-cz',
            'csw',
            'csw-ca',
            'cu',
            'cu-ru',
            'cv',
            'cv-ru',
            'cy',
            'cy-gb',
            'da',
            'da-dk',
            'da-gl',
            'dav',
            'dav-ke',
            'de',
            'de-at',
            'de-be',
            'de-ch',
            'de-de',
            'de-gr',
            'de-it',
            'de-li',
            'de-lu',
            'dje',
            'dje-ne',
            'doi',
            'doi-in',
            'dsb',
            'dsb-de',
            'dua',
            'dua-cm',
            'dv',
            'dyo',
            'dyo-sn',
            'dz',
            'dz-bt',
            'ebu',
            'ebu-ke',
            'ee',
            'ee-gh',
            'ee-tg',
            'el',
            'el-cy',
            'el-gr',
            'en',
            'en-001',
            'en-150',
            'en-ae',
            'en-ag',
            'en-ai',
            'en-as',
            'en-at',
            'en-au',
            'en-bb',
            'en-be',
            'en-bi',
            'en-bm',
            'en-bs',
            'en-bw',
            'en-bz',
            'en-ca',
            'en-cc',
            'en-ch',
            'en-ck',
            'en-cm',
            'en-cn',
            'en-cx',
            'en-cy',
            'en-cz',
            'en-de',
            'en-dg',
            'en-dk',
            'en-dm',
            'en-ee',
            'en-eg',
            'en-er',
            'en-es',
            'en-fi',
            'en-fj',
            'en-fk',
            'en-fm',
            'en-fr',
            'en-gb',
            'en-gd',
            'en-gg',
            'en-gh',
            'en-gi',
            'en-gm',
            'en-gs',
            'en-gu',
            'en-gy',
            'en-hk',
            'en-hu',
            'en-id',
            'en-ie',
            'en-il',
            'en-im',
            'en-in',
            'en-io',
            'en-it',
            'en-je',
            'en-jm',
            'en-ke',
            'en-ki',
            'en-kn',
            'en-ky',
            'en-lc',
            'en-lr',
            'en-ls',
            'en-lu',
            'en-mg',
            'en-mh',
            'en-mo',
            'en-mp',
            'en-ms',
            'en-mt',
            'en-mu',
            'en-mv',
            'en-mw',
            'en-mx',
            'en-my',
            'en-na',
            'en-nf',
            'en-ng',
            'en-nl',
            'en-no',
            'en-nr',
            'en-nu',
            'en-nz',
            'en-pg',
            'en-ph',
            'en-pk',
            'en-pl',
            'en-pn',
            'en-pr',
            'en-pt',
            'en-pw',
            'en-ro',
            'en-rw',
            'en-sb',
            'en-sc',
            'en-sd',
            'en-se',
            'en-sg',
            'en-sh',
            'en-si',
            'en-sk',
            'en-sl',
            'en-ss',
            'en-sx',
            'en-sz',
            'en-tc',
            'en-th',
            'en-tk',
            'en-tn',
            'en-to',
            'en-tt',
            'en-tv',
            'en-tz',
            'en-ug',
            'en-um',
            'en-us',
            'en-vc',
            'en-vg',
            'en-vi',
            'en-vn',
            'en-vu',
            'en-ws',
            'en-za',
            'en-zm',
            'en-zw',
            'eo',
            'eo-001',
            'es',
            'es-419',
            'es-ar',
            'es-bo',
            'es-br',
            'es-bz',
            'es-cl',
            'es-co',
            'es-cr',
            'es-cu',
            'es-do',
            'es-ea',
            'es-ec',
            'es-es',
            'es-gq',
            'es-gt',
            'es-hn',
            'es-ic',
            'es-mx',
            'es-ni',
            'es-pa',
            'es-pe',
            'es-ph',
            'es-pr',
            'es-py',
            'es-sv',
            'es-us',
            'es-uy',
            'es-ve',
            'et',
            'et-ee',
            'eu',
            'eu-es',
            'ewo',
            'ewo-cm',
            'fa',
            'fa-af',
            'fa-ir',
            'ff',
            'ff-bf',
            'ff-cm',
            'ff-gh',
            'ff-gm',
            'ff-gn',
            'ff-gw',
            'ff-lr',
            'ff-mr',
            'ff-ne',
            'ff-ng',
            'ff-sl',
            'ff-sn',
            'fi',
            'fi-fi',
            'fil',
            'fil-ph',
            'fj',
            'fo',
            'fo-dk',
            'fo-fo',
            'fr',
            'fr-be',
            'fr-bf',
            'fr-bi',
            'fr-bj',
            'fr-bl',
            'fr-ca',
            'fr-cd',
            'fr-cf',
            'fr-cg',
            'fr-ch',
            'fr-ci',
            'fr-cm',
            'fr-dj',
            'fr-dz',
            'fr-fr',
            'fr-ga',
            'fr-gf',
            'fr-gn',
            'fr-gp',
            'fr-gq',
            'fr-ht',
            'fr-km',
            'fr-lu',
            'fr-ma',
            'fr-mc',
            'fr-mf',
            'fr-mg',
            'fr-ml',
            'fr-mq',
            'fr-mr',
            'fr-mu',
            'fr-nc',
            'fr-ne',
            'fr-pf',
            'fr-pm',
            'fr-re',
            'fr-rw',
            'fr-sc',
            'fr-sn',
            'fr-sy',
            'fr-td',
            'fr-tg',
            'fr-tn',
            'fr-vu',
            'fr-wf',
            'fr-yt',
            'frr',
            'frr-de',
            'fur',
            'fur-it',
            'fy',
            'fy-nl',
            'ga',
            'ga-gb',
            'ga-ie',
            'gaa',
            'gaa-gh',
            'gd',
            'gd-gb',
            'gl',
            'gl-es',
            'gn',
            'gsw',
            'gsw-ch',
            'gsw-fr',
            'gsw-li',
            'gu',
            'gu-in',
            'guz',
            'guz-ke',
            'gv',
            'gv-im',
            'ha',
            'ha-gh',
            'ha-ne',
            'ha-ng',
            'haw',
            'haw-us',
            'he',
            'he-il',
            'hi',
            'hi-in',
            'hmn',
            'ho',
            'hr',
            'hr-ba',
            'hr-hr',
            'hsb',
            'hsb-de',
            'ht',
            'ht-ht',
            'hu',
            'hu-hu',
            'hy',
            'hy-am',
            'hz',
            'ia',
            'ia-001',
            'id',
            'id-id',
            'ie',
            'ie-ee',
            'ig',
            'ig-ng',
            'ii',
            'ii-cn',
            'ik',
            'io',
            'is',
            'is-is',
            'it',
            'it-ch',
            'it-it',
            'it-sm',
            'it-va',
            'iu',
            'ja',
            'ja-jp',
            'jgo',
            'jgo-cm',
            'jmc',
            'jmc-tz',
            'jv',
            'jv-id',
            'ka',
            'ka-ge',
            'kab',
            'kab-dz',
            'kam',
            'kam-ke',
            'kar',
            'kde',
            'kde-tz',
            'kea',
            'kea-cv',
            'kg',
            'kgp',
            'kgp-br',
            'kh',
            'khq',
            'khq-ml',
            'ki',
            'ki-ke',
            'kj',
            'kk',
            'kk-kz',
            'kkj',
            'kkj-cm',
            'kl',
            'kl-gl',
            'kln',
            'kln-ke',
            'km',
            'km-kh',
            'kn',
            'kn-in',
            'ko',
            'ko-cn',
            'ko-kp',
            'ko-kr',
            'kok',
            'kok-in',
            'kr',
            'ks',
            'ks-in',
            'ksb',
            'ksb-tz',
            'ksf',
            'ksf-cm',
            'ksh',
            'ksh-de',
            'ku',
            'ku-tr',
            'kv',
            'kw',
            'kw-gb',
            'kxv',
            'kxv-in',
            'ky',
            'ky-kg',
            'la',
            'lag',
            'lag-tz',
            'lb',
            'lb-lu',
            'lg',
            'lg-ug',
            'li',
            'lij',
            'lij-it',
            'lkt',
            'lkt-us',
            'lmo',
            'lmo-it',
            'ln',
            'ln-ao',
            'ln-cd',
            'ln-cf',
            'ln-cg',
            'lo',
            'lo-la',
            'lrc',
            'lrc-iq',
            'lrc-ir',
            'lt',
            'lt-lt',
            'lu',
            'lu-cd',
            'luo',
            'luo-ke',
            'luy',
            'luy-ke',
            'lv',
            'lv-lv',
            'mai',
            'mai-in',
            'mas',
            'mas-ke',
            'mas-tz',
            'mdf',
            'mdf-ru',
            'mer',
            'mer-ke',
            'mfe',
            'mfe-mu',
            'mg',
            'mg-mg',
            'mgh',
            'mgh-mz',
            'mgo',
            'mgo-cm',
            'mh',
            'mi',
            'mi-nz',
            'mk',
            'mk-mk',
            'ml',
            'ml-in',
            'mn',
            'mn-mn',
            'mni',
            'mni-in',
            'mr',
            'mr-in',
            'ms',
            'ms-bn',
            'ms-id',
            'ms-my',
            'ms-sg',
            'mt',
            'mt-mt',
            'mua',
            'mua-cm',
            'my',
            'my-mm',
            'mzn',
            'mzn-ir',
            'na',
            'naq',
            'naq-na',
            'nb',
            'nb-no',
            'nb-sj',
            'nd',
            'nd-zw',
            'nds',
            'nds-de',
            'nds-nl',
            'ne',
            'ne-in',
            'ne-np',
            'ng',
            'nl',
            'nl-aw',
            'nl-be',
            'nl-bq',
            'nl-ch',
            'nl-cw',
            'nl-lu',
            'nl-nl',
            'nl-sr',
            'nl-sx',
            'nmg',
            'nmg-cm',
            'nn',
            'nn-no',
            'nnh',
            'nnh-cm',
            'no',
            'no-no',
            'nqo',
            'nqo-gn',
            'nr',
            'nso',
            'nso-za',
            'nus',
            'nus-ss',
            'nv',
            'ny',
            'nyn',
            'nyn-ug',
            'oc',
            'oc-es',
            'oc-fr',
            'oj',
            'om',
            'om-et',
            'om-ke',
            'or',
            'or-in',
            'os',
            'os-ge',
            'os-ru',
            'pa',
            'pa-in',
            'pa-pk',
            'pcm',
            'pcm-ng',
            'pi',
            'pis',
            'pis-sb',
            'pl',
            'pl-pl',
            'prg',
            'prg-001',
            'ps',
            'ps-af',
            'ps-pk',
            'pt',
            'pt-ao',
            'pt-br',
            'pt-ch',
            'pt-cv',
            'pt-gq',
            'pt-gw',
            'pt-lu',
            'pt-mo',
            'pt-mz',
            'pt-pt',
            'pt-st',
            'pt-tl',
            'qu',
            'qu-bo',
            'qu-ec',
            'qu-pe',
            'raj',
            'raj-in',
            'rm',
            'rm-ch',
            'rn',
            'rn-bi',
            'ro',
            'ro-md',
            'ro-ro',
            'rof',
            'rof-tz',
            'ru',
            'ru-by',
            'ru-kg',
            'ru-kz',
            'ru-md',
            'ru-ru',
            'ru-ua',
            'rw',
            'rw-rw',
            'rwk',
            'rwk-tz',
            'sa',
            'sa-in',
            'sah',
            'sah-ru',
            'saq',
            'saq-ke',
            'sat',
            'sat-in',
            'sbp',
            'sbp-tz',
            'sc',
            'sc-it',
            'sd',
            'sd-in',
            'sd-pk',
            'se',
            'se-fi',
            'se-no',
            'se-se',
            'seh',
            'seh-mz',
            'ses',
            'ses-ml',
            'sg',
            'sg-cf',
            'shi',
            'shi-ma',
            'si',
            'si-lk',
            'sk',
            'sk-sk',
            'sl',
            'sl-si',
            'sm',
            'smn',
            'smn-fi',
            'sms',
            'sms-fi',
            'sn',
            'sn-zw',
            'so',
            'so-dj',
            'so-et',
            'so-ke',
            'so-so',
            'sq',
            'sq-al',
            'sq-mk',
            'sq-xk',
            'sr',
            'sr-ba',
            'sr-cs',
            'sr-me',
            'sr-rs',
            'sr-xk',
            'ss',
            'st',
            'st-ls',
            'st-za',
            'su',
            'su-id',
            'sv',
            'sv-ax',
            'sv-fi',
            'sv-se',
            'sw',
            'sw-cd',
            'sw-ke',
            'sw-tz',
            'sw-ug',
            'sy',
            'syr',
            'syr-iq',
            'syr-sy',
            'szl',
            'szl-pl',
            'ta',
            'ta-in',
            'ta-lk',
            'ta-my',
            'ta-sg',
            'te',
            'te-in',
            'teo',
            'teo-ke',
            'teo-ug',
            'tg',
            'tg-tj',
            'th',
            'th-th',
            'ti',
            'ti-er',
            'ti-et',
            'tk',
            'tk-tm',
            'tl',
            'tn',
            'tn-bw',
            'tn-za',
            'to',
            'to-to',
            'tok',
            'tok-001',
            'tr',
            'tr-cy',
            'tr-tr',
            'ts',
            'tt',
            'tt-ru',
            'tw',
            'twq',
            'twq-ne',
            'ty',
            'tzm',
            'tzm-ma',
            'ug',
            'ug-cn',
            'uk',
            'uk-ua',
            'ur',
            'ur-in',
            'ur-pk',
            'uz',
            'uz-af',
            'uz-uz',
            'vai',
            'vai-lr',
            've',
            'vec',
            'vec-it',
            'vi',
            'vi-vn',
            'vmw',
            'vmw-mz',
            'vo',
            'vo-001',
            'vun',
            'vun-tz',
            'wa',
            'wae',
            'wae-ch',
            'wo',
            'wo-sn',
            'xh',
            'xh-za',
            'xnr',
            'xnr-in',
            'xog',
            'xog-ug',
            'yav',
            'yav-cm',
            'yi',
            'yi-001',
            'yi-ua',
            'yo',
            'yo-bj',
            'yo-ng',
            'yrl',
            'yrl-br',
            'yrl-co',
            'yrl-ve',
            'yue',
            'yue-cn',
            'yue-hk',
            'yue-mo',
            'za',
            'za-cn',
            'zgh',
            'zgh-ma',
            'zh',
            'zh-cn',
            'zh-hans',
            'zh-hant',
            'zh-hk',
            'zh-mo',
            'zh-my',
            'zh-sg',
            'zh-tw',
            'zu',
            'zu-za',
          ])
          .meta({
            description:
              'The explicitly defined ISO 639 language code of the Blog Post. If null, the Blog Post will default to the language of the ParentBlog.',
            examples: [null],
          }),
        layoutSections: z
          .record(z.string(), LayoutSectionSchema)
          .meta({
            description: 'A structure detailing the layout sections of the blog post.',
            examples: [null],
          }),
        linkRelCanonicalUrl: z
          .string()
          .meta({
            description:
              'Optional override to set the URL to be used in the rel=canonical link tag on the page.',
            examples: [null],
          }),
        mabExperimentId: z
          .string()
          .meta({ description: 'Unique identifier of the MAB Experiment', examples: [null] }),
        metaDescription: z
          .string()
          .meta({
            description: 'A description that goes in <meta> tag on the page.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({ description: 'The internal name of the Blog Post.', examples: [null] }),
        pageExpiryDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The date at which this blog post should expire and begin redirecting to another url or page.',
            examples: [null],
          }),
        pageExpiryEnabled: z
          .boolean()
          .meta({
            description:
              'Boolean describing if the page expiration feature is enabled for this blog post.',
            examples: [null],
          }),
        pageExpiryRedirectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The ID of another page this blog post's url should redirect to once this blog post expires. Should only set this or pageExpiryRedirectUrl.",
            examples: [null],
          }),
        pageExpiryRedirectUrl: z
          .string()
          .meta({
            description:
              "The URL this blog post's url should redirect to once it expires. Should only set this or pageExpiryRedirectId.",
            examples: [null],
          }),
        password: z
          .string()
          .meta({
            description:
              'Set this to create a password protected page. Entering the password will be required to view the page.',
            examples: [null],
          }),
        postBody: z
          .string()
          .meta({ description: 'The HTML of the main post body.', examples: [null] }),
        postSummary: z
          .string()
          .meta({
            description: 'The summary of the blog post that will appear on the main listing page.',
            examples: [null],
          }),
        publicAccessRules: z
          .array(PublicAccessRuleSchema)
          .meta({
            description: 'Rules for require member registration to access private content.',
            examples: [null],
          }),
        publicAccessRulesEnabled: z
          .boolean()
          .meta({
            description: 'Boolean to determine whether or not to respect publicAccessRules.',
            examples: [null],
          }),
        publishDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date (ISO8601 format) the blog post is to be published at.',
            examples: [null],
          }),
        publishImmediately: z
          .boolean()
          .meta({
            description:
              'Set this to true if you want to be published immediately when the schedule publish endpoint is called, and to ignore the publish_date setting.',
            examples: [null],
          }),
        publishedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the blog post was published, in ISO 8601 format.',
            examples: [null],
          }),
        rssBody: z
          .string()
          .meta({
            description: 'The contents of the RSS body for this Blog Post.',
            examples: [null],
          }),
        rssSummary: z
          .string()
          .meta({
            description: 'The contents of the RSS summary for this Blog Post.',
            examples: [null],
          }),
        slug: z
          .string()
          .meta({
            description:
              'The path of the this blog post. This field is appended to the domain to construct the url of this post.',
            examples: [null],
          }),
        state: z
          .string()
          .max(25)
          .meta({
            description: 'An ENUM descibing the current state of this Blog Post.',
            examples: [null],
          }),
        tagIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: [null] }),
          )
          .meta({
            description: 'List of IDs for the tags associated with this Blog Post.',
            examples: [null],
          }),
        themeSettingsValues: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description: 'A collection of settings specific to the theme applied to the blog post.',
            examples: [null],
          }),
        translatedFromId: z
          .string()
          .meta({
            description: 'ID of the primary blog post this object was translated from.',
            examples: [null],
          }),
        translations: z
          .record(z.string(), ContentLanguageVariationSchema)
          .meta({
            description:
              'A map of translations for the blog post, each associated with a specific language variation.',
            examples: [null],
          }),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp (ISO8601 format) when this Blog Post was updated.',
            examples: [null],
          }),
        updatedById: z
          .string()
          .meta({
            description: 'The ID of the user that updated this Blog Post.',
            examples: [null],
          }),
        url: z
          .string()
          .meta({
            description: 'A generated field representing the URL of this blog post.',
            examples: [null],
          }),
        useFeaturedImage: z
          .boolean()
          .meta({
            description: 'Boolean to determine if this post should use a featuredImage.',
            examples: [null],
          }),
        widgetContainers: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description:
              'A data structure containing the data for all the modules inside the containers for this post. This will only be populated if the page has widget containers.',
            examples: [null],
          }),
        widgets: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description: 'A data structure containing the data for all the modules for this page.',
            examples: [null],
          }),
      }),
    )
    .output(BlogPostSchema),
  postCmsBlogs202609PostsObjectIdDraftPushLive: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/{objectId}/draft/push-live',
      tags: ['Basic'],
      summary: 'Publish blog post draft',
      description:
        'Publish the draft version of the blog post, sending its content to the live page.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ objectId: z.string().meta({ examples: [null] }) })),
  postCmsBlogs202609PostsObjectIdDraftReset: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/{objectId}/draft/reset',
      tags: ['Basic'],
      summary: 'Reset post draft to the live version',
      description:
        'Discard all drafted content, resetting the draft to contain the content in the currently published version.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ objectId: z.string().meta({ examples: [null] }) })),
  getCmsBlogs202609PostsObjectIdRevisions: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/posts/{objectId}/revisions',
      tags: ['Revisions'],
      summary: 'Retrieves all previous versions of a post',
      description: 'Retrieve all the previous versions of a blog post.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalBlogPostVersionSchema),
  getCmsBlogs202609PostsObjectIdRevisionsRevisionId: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}',
      tags: ['Revisions'],
      summary: 'Retrieve a previous version of a blog post',
      description: 'Retrieve a previous version of a blog post.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(BlogPostVersionSchema),
  postCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestore: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}/restore',
      tags: ['Revisions'],
      summary: 'Restore a previous version',
      description: 'Restores a blog post to one of its previous versions.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(BlogPostSchema),
  postCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraft: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}/restore-to-draft',
      tags: ['Revisions'],
      summary: 'Restore a draft to a previous version',
      description:
        'Takes a specified version of a blog post, sets it as the new draft version of the blog post.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(BlogPostSchema),
  getCmsBlogs202609TagsCursor: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/tags/cursor',
      tags: ['Basic'],
      summary: 'List tags',
      description:
        'Retrieve a list of blog tags from your HubSpot account. This endpoint supports pagination and filtering based on creation and update timestamps. It is useful for managing and organizing your blog content by tags.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CursorPagedResultTagLongSchema),
  getCmsBlogs202609TagsCursorQuery: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/tags/cursor/query',
      tags: ['Basic'],
      summary: 'Query Tags',
      description:
        'Retrieve a list of blog tags using various filters and sorting options. This endpoint supports pagination and allows you to filter tags based on creation and update timestamps. It is useful for managing and organizing blog content by tags.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CursorPagedResultTagLongSchema),
}
