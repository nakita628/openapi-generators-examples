import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AttachToLangPrimaryRequestVNextSchema,
  BatchInputStringSchema,
  BatchInputTagSchema,
  BatchResponseTagSchema,
  CollectionResponseWithTotalTagForwardPagingSchema,
  CursorPagedResultBlogAuthorLongSchema,
  CursorPagedResultBlogPostLongSchema,
  CursorPagedResultTagLongSchema,
  DetachFromLangGroupRequestVNextSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  TagCloneRequestVNextSchema,
  TagSchema,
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
        'Retrieve a list of blog authors using cursor-based pagination. This endpoint allows filtering by creation and update timestamps, sorting, and limiting the number of results per page. It is useful for managing and displaying blog authors in a paginated format.',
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
        'Retrieve a list of blog authors using various filters and sorting options. This endpoint supports pagination and allows filtering by creation and update timestamps. It is useful for fetching specific authors based on their creation or update dates, or for retrieving archived authors.',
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
  getCmsBlogs202609PostsCursor: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/posts/cursor',
      tags: ['Basic'],
      summary: 'List posts',
      description:
        'Retrieve a list of blog posts using cursor-based pagination. This endpoint allows filtering by creation and update timestamps, sorting, and limiting the number of results per page. It is useful for fetching large sets of blog posts efficiently.',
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
        'Retrieve a list of blog posts using various filters and sorting options. This endpoint supports pagination and allows you to filter posts based on creation or update times, sort them, and specify properties to include in the response. It can also include archived posts if specified.',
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
  getCmsBlogs202609Tags: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/tags',
      tags: ['Basic'],
      summary: 'Get all Blog Tags',
      description:
        'Get the list of blog tags. Supports paging and filtering. This method would be useful for an integration that examined these models and used an external service to suggest edits.\n',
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
    .output(CollectionResponseWithTotalTagForwardPagingSchema),
  postCmsBlogs202609Tags: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/tags',
      tags: ['Basic'],
      summary: 'Create a new Blog Tag',
      description: 'Create a new Blog Tag.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(TagSchema)
    .output(TagSchema),
  postCmsBlogs202609TagsBatchArchive: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/tags/batch/archive',
      tags: ['Batch'],
      summary: 'Delete a batch of Blog Tags',
      description: 'Delete the Blog Tag objects identified in the request body.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(BatchInputStringSchema),
  postCmsBlogs202609TagsBatchCreate: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/tags/batch/create',
      tags: ['Batch'],
      summary: 'Create a batch of Blog Tags',
      description: 'Create the Blog Tag objects detailed in the request body.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(BatchInputTagSchema)
    .output(BatchResponseTagSchema),
  postCmsBlogs202609TagsBatchRead: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/tags/batch/read',
      tags: ['Batch'],
      summary: 'Retrieve a batch of Blog Tags',
      description: 'Retrieve the Blog Tag objects identified in the request body.',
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
    .output(BatchResponseTagSchema),
  postCmsBlogs202609TagsBatchUpdate: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/tags/batch/update',
      tags: ['Batch'],
      summary: 'Update a batch of Blog Tags',
      description: 'Update the Blog Tag objects identified in the request body.',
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
    .output(BatchResponseTagSchema),
  getCmsBlogs202609TagsCursor: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/tags/cursor',
      tags: ['Basic'],
      summary: 'List Tags',
      description:
        'Retrieve a list of blog tags from your HubSpot account. This endpoint supports filtering by creation and update timestamps, sorting, and pagination. It is useful for managing and organizing tags associated with blog posts.',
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
        'Retrieve a list of blog tags with various filtering and sorting options. This endpoint supports pagination and can return archived tags if specified. Use this endpoint to manage and organize your blog tags effectively.',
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
  postCmsBlogs202609TagsMultiLanguageAttachToLangGroup: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/tags/multi-language/attach-to-lang-group',
      tags: ['Multi-language'],
      summary: 'Attach a Blog Tag to a multi-language group',
      description: 'Attach a Blog Tag to a multi-language group.',
      successStatus: 201,
    })
    .input(AttachToLangPrimaryRequestVNextSchema),
  postCmsBlogs202609TagsMultiLanguageCreateLanguageVariation: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/tags/multi-language/create-language-variation',
      tags: ['Multi-language'],
      summary: 'Create a new language variation',
      description: 'Create a new language variation from an existing Blog Tag',
      successDescription: 'successful operation',
    })
    .input(TagCloneRequestVNextSchema)
    .output(TagSchema),
  postCmsBlogs202609TagsMultiLanguageDetachFromLangGroup: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/tags/multi-language/detach-from-lang-group',
      tags: ['Multi-language'],
      summary: 'Detach a Blog Tag from a multi-language group',
      description: 'Detach a Blog Tag from a multi-language group.',
      successStatus: 201,
    })
    .input(DetachFromLangGroupRequestVNextSchema),
  putCmsBlogs202609TagsMultiLanguageSetNewLangPrimary: oc
    .route({
      method: 'PUT',
      path: '/cms/blogs/2026-09/tags/multi-language/set-new-lang-primary',
      tags: ['Multi-language'],
      summary: 'Set a new primary language',
      description: 'Set a Blog Tag as the primary language of a multi-language group.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(SetNewLanguagePrimaryRequestVNextSchema),
  postCmsBlogs202609TagsMultiLanguageUpdateLanguages: oc
    .route({
      method: 'POST',
      path: '/cms/blogs/2026-09/tags/multi-language/update-languages',
      tags: ['Multi-language'],
      summary: 'Update languages of multi-language group',
      description: 'Explicitly set new languages for each Blog Tag in a multi-language group.',
      successStatus: 201,
    })
    .input(UpdateLanguagesRequestVNextSchema),
  getCmsBlogs202609TagsObjectId: oc
    .route({
      method: 'GET',
      path: '/cms/blogs/2026-09/tags/{objectId}',
      tags: ['Basic'],
      summary: 'Retrieve a Blog Tag',
      description: 'Retrieve the Blog Tag object identified by the id in the path.',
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
    .output(TagSchema),
  deleteCmsBlogs202609TagsObjectId: oc
    .route({
      method: 'DELETE',
      path: '/cms/blogs/2026-09/tags/{objectId}',
      tags: ['Basic'],
      summary: 'Delete a Blog Tag',
      description: 'Delete the Blog Tag object identified by the id in the path.',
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
  patchCmsBlogs202609TagsObjectId: oc
    .route({
      method: 'PATCH',
      path: '/cms/blogs/2026-09/tags/{objectId}',
      tags: ['Basic'],
      summary: 'Update a Blog Tag',
      description:
        'Sparse updates a single Blog Tag object identified by the id in the path.\nAll the column values need not be specified. Only the that need to be modified can be specified.\n',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp (ISO8601 format) when this Blog Tag was created.',
            examples: [null],
          }),
        deletedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp (ISO8601 format) when this Blog Tag was deleted.',
            examples: [null],
          }),
        id: z.string().meta({ description: 'The unique ID of the Blog Tag.', examples: [null] }),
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
            description: 'The explicitly defined ISO 639 language code of the tag.',
            examples: [null],
          }),
        name: z.string().meta({ description: 'The name of the tag.', examples: [null] }),
        slug: z
          .string()
          .meta({
            description: 'A URL-friendly version of the tag name, typically used in web addresses.',
            examples: [null],
          }),
        translatedFromId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'ID of the primary tag this object was translated from.',
            examples: [null],
          }),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp (ISO8601 format) when this Blog Tag was updated.',
            examples: [null],
          }),
      }),
    )
    .output(TagSchema),
}
