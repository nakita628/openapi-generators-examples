import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountCreateSchema,
  AccountGroupRolesSchema,
  AccountReportSchema,
  AccountSchema,
  ArticleCompletePrivateSchema,
  ArticleCompleteSchema,
  ArticleConfidentialitySchema,
  ArticleCreateSchema,
  ArticleDOISchema,
  ArticleEmbargoSchema,
  ArticleHandleSchema,
  ArticleSchema,
  ArticleSearchSchema,
  ArticleVersionsSchema,
  ArticleWithProjectSchema,
  AuthorCompleteSchema,
  AuthorSchema,
  CategorySchema,
  CollectionCompletePrivateSchema,
  CollectionCompleteSchema,
  CollectionCreateSchema,
  CollectionDOISchema,
  CollectionHandleSchema,
  CollectionSchema,
  CollectionSearchSchema,
  CollectionVersionsSchema,
  CreateProjectResponseSchema,
  CurationCommentSchema,
  CurationDetailSchema,
  CurationSchema,
  CustomArticleFieldAddSchema,
  FundingCreateSchema,
  FundingInformationSchema,
  FundingSearchSchema,
  GroupEmbargoOptionsSchema,
  GroupSchema,
  InstitutionAccountsSearchSchema,
  InstitutionSchema,
  ItemTypeSchema,
  LicenseSchema,
  LocationSchema,
  LocationWarningsSchema,
  LocationWarningsUpdateSchema,
  PrivateArticleSearchSchema,
  PrivateAuthorsSearchSchema,
  PrivateCollectionSearchSchema,
  PrivateFileSchema,
  PrivateLinkResponseSchema,
  PrivateLinkSchema,
  ProjectArticleSchema,
  ProjectCollaboratorSchema,
  ProjectCompletePrivateSchema,
  ProjectCompleteSchema,
  ProjectCreateSchema,
  ProjectNotePrivateSchema,
  ProjectNoteSchema,
  ProjectPrivateSchema,
  ProjectSchema,
  ProjectsSearchSchema,
  PublicFileSchema,
  ResponseMessageSchema,
  RoleSchema,
  ShortAccountSchema,
  ShortCustomFieldSchema,
  TimelineUpdateSchema,
  UserSchema,
} from './components'

export const contract = {
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      tags: ['other'],
      summary: 'Private Account information',
      description: 'Account information for token/personal token',
      successDescription: 'OK. Account representation',
    })
    .output(AccountSchema),
  getAccountArticles: oc
    .route({
      method: 'GET',
      path: '/account/articles',
      tags: ['articles'],
      summary: 'Private Articles',
      description: 'Get Own Articles',
      successDescription: 'OK. An array of articles belonging to the account',
    })
    .input(
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    )
    .output(z.array(ArticleSchema)),
  postAccountArticles: oc
    .route({
      method: 'POST',
      path: '/account/articles',
      tags: ['articles'],
      summary: 'Create new Article',
      description: 'Create a new Article by sending article information',
      successStatus: 201,
    })
    .input(ArticleCreateSchema)
    .output(LocationWarningsSchema),
  getAccountArticlesExport: oc
    .route({
      method: 'GET',
      path: '/account/articles/export',
      tags: ['articles'],
      summary: 'Account Article Report',
      description:
        'Return status on all reports generated for the account from the oauth credentials',
      successDescription: 'OK. An array of account report entries',
    })
    .input(z.object({ group_id: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
    .output(z.array(AccountReportSchema)),
  postAccountArticlesExport: oc
    .route({
      method: 'POST',
      path: '/account/articles/export',
      tags: ['articles'],
      summary: 'Initiate a new Report',
      description:
        'Initiate a new Article Report for this Account. There is a limit of 1 report per day.',
      successDescription: 'OK. AccountReport created.',
    })
    .output(AccountReportSchema),
  postAccountArticlesSearch: oc
    .route({
      method: 'POST',
      path: '/account/articles/search',
      tags: ['articles'],
      summary: 'Private Articles search',
      description: 'Returns a list of private articles filtered by the search parameters',
      successDescription: 'OK. An array of articles',
    })
    .input(PrivateArticleSearchSchema)
    .output(z.array(ArticleWithProjectSchema)),
  getAccountArticlesArticleId: oc
    .route({
      method: 'GET',
      path: '/account/articles/{article_id}',
      tags: ['articles'],
      summary: 'Article details',
      description: 'View a private article',
      successDescription: 'OK. Article representation',
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(ArticleCompletePrivateSchema),
  putAccountArticlesArticleId: oc
    .route({
      method: 'PUT',
      path: '/account/articles/{article_id}',
      tags: ['articles'],
      summary: 'Update article',
      description:
        'Updating an article by passing body parameters; request can also be made with the PATCH method.',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        authors: z
          .array(z.object({}))
          .default([])
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ name: 'John Doe' }, { id: 1000008 }]],
          })
          .exactOptional(),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .default([])
          .meta({
            description:
              'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
            examples: [[1, 10, 11]],
          })
          .exactOptional(),
        categories_by_source_id: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of category source ids to be associated with the article, supersedes the categories property',
            examples: [['300204', '400207']],
          })
          .exactOptional(),
        custom_fields: z
          .object({})
          .meta({
            description: 'List of key, values pairs to be associated with the article',
            examples: [{ defined_key: 'value for it' }],
          })
          .exactOptional(),
        custom_fields_list: z
          .array(CustomArticleFieldAddSchema)
          .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
          .exactOptional(),
        defined_type: z
          .string()
          .meta({
            description:
              '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
            examples: ['media'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .default('')
          .meta({
            description:
              'The article description. In a publisher case, usually this is the remote article description',
            examples: ['Test description of article'],
          })
          .exactOptional(),
        doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        funding: z
          .string()
          .default('')
          .meta({ description: 'Grant number or funding authority' })
          .exactOptional(),
        funding_list: z
          .array(FundingCreateSchema)
          .meta({ description: 'Funding creation / update items' })
          .exactOptional(),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
          })
          .exactOptional(),
        handle: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        is_metadata_record: z
          .boolean()
          .meta({ description: 'True if article has no files', examples: [true] })
          .exactOptional(),
        keywords: z
          .array(z.string())
          .default([])
          .meta({
            description: 'List of tags to be associated with the article. Tags can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        license: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'License id for this article.', examples: [1] })
          .exactOptional(),
        metadata_reason: z
          .string()
          .meta({ description: 'Article metadata reason', examples: ['hosted somewhere else'] })
          .exactOptional(),
        references: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
            examples: [['http://figshare.com', 'http://api.figshare.com']],
          })
          .exactOptional(),
        resource_doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
          })
          .exactOptional(),
        resource_title: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article title.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of tags to be associated with the article. Keywords can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        timeline: TimelineUpdateSchema.exactOptional(),
        title: z
          .string()
          .min(3)
          .max(1000)
          .meta({ description: 'Title of article', examples: ['Test article title'] })
          .exactOptional(),
      }),
    )
    .output(LocationWarningsUpdateSchema),
  deleteAccountArticlesArticleId: oc
    .route({
      method: 'DELETE',
      path: '/account/articles/{article_id}',
      tags: ['articles'],
      summary: 'Delete article',
      description: 'Delete an article',
      successStatus: 204,
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
  getAccountArticlesArticleIdAuthors: oc
    .route({
      method: 'GET',
      path: '/account/articles/{article_id}/authors',
      tags: ['articles'],
      summary: 'List article authors',
      description: 'List article authors',
      successDescription: 'OK. Authors list for article',
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(AuthorSchema)),
  postAccountArticlesArticleIdAuthors: oc
    .route({
      method: 'POST',
      path: '/account/articles/{article_id}/authors',
      tags: ['articles'],
      summary: 'Add article authors',
      description:
        'Associate new authors with the article. This will add new authors to the list of already associated authors',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        authors: z
          .array(z.object({}))
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]],
          }),
      }),
    ),
  putAccountArticlesArticleIdAuthors: oc
    .route({
      method: 'PUT',
      path: '/account/articles/{article_id}/authors',
      tags: ['articles'],
      summary: 'Replace article authors',
      description:
        'Associate new authors with the article. This will remove all already associated authors and add these new ones',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        authors: z
          .array(z.object({}))
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]],
          }),
      }),
    ),
  deleteAccountArticlesArticleIdAuthorsAuthorId: oc
    .route({
      method: 'DELETE',
      path: '/account/articles/{article_id}/authors/{author_id}',
      tags: ['articles'],
      summary: 'Delete article author',
      description: 'De-associate author from article',
      successStatus: 204,
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        author_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
  getAccountArticlesArticleIdCategories: oc
    .route({
      method: 'GET',
      path: '/account/articles/{article_id}/categories',
      tags: ['articles'],
      summary: 'List article categories',
      description: 'List article categories',
      successDescription: 'OK. Article categories',
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(CategorySchema)),
  postAccountArticlesArticleIdCategories: oc
    .route({
      method: 'POST',
      path: '/account/articles/{article_id}/categories',
      tags: ['articles'],
      summary: 'Add article categories',
      description:
        'Associate new categories with the article. This will add new categories to the list of already associated categories',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of category' }),
          )
          .meta({ description: 'List of category ids', examples: [[1, 10, 11]] }),
      }),
    ),
  putAccountArticlesArticleIdCategories: oc
    .route({
      method: 'PUT',
      path: '/account/articles/{article_id}/categories',
      tags: ['articles'],
      summary: 'Replace article categories',
      description:
        'Associate new categories with the article. This will remove all already associated categories and add these new ones',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of category' }),
          )
          .meta({ description: 'List of category ids', examples: [[1, 10, 11]] }),
      }),
    ),
  deleteAccountArticlesArticleIdCategoriesCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/account/articles/{article_id}/categories/{category_id}',
      tags: ['articles'],
      summary: 'Delete article category',
      description: 'De-associate category from article',
      successStatus: 204,
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        category_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
  getAccountArticlesArticleIdConfidentiality: oc
    .route({
      method: 'GET',
      path: '/account/articles/{article_id}/confidentiality',
      tags: ['articles'],
      summary: 'Article confidentiality details',
      description:
        'View confidentiality settings. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
      successDescription: 'OK. Article categories',
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(ArticleConfidentialitySchema),
  putAccountArticlesArticleIdConfidentiality: oc
    .route({
      method: 'PUT',
      path: '/account/articles/{article_id}/confidentiality',
      tags: ['articles'],
      summary: 'Update article confidentiality',
      description:
        'Update confidentiality settings. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        reason: z.string().meta({ description: 'Reason for confidentiality' }),
      }),
    ),
  deleteAccountArticlesArticleIdConfidentiality: oc
    .route({
      method: 'DELETE',
      path: '/account/articles/{article_id}/confidentiality',
      tags: ['articles'],
      summary: 'Delete article confidentiality',
      description:
        'Delete confidentiality settings. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
      successStatus: 204,
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
  getAccountArticlesArticleIdEmbargo: oc
    .route({
      method: 'GET',
      path: '/account/articles/{article_id}/embargo',
      tags: ['articles'],
      summary: 'Article Embargo Details',
      description: 'View a private article embargo details',
      successDescription: 'OK. Embargo for article',
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(ArticleEmbargoSchema),
  putAccountArticlesArticleIdEmbargo: oc
    .route({
      method: 'PUT',
      path: '/account/articles/{article_id}/embargo',
      tags: ['articles'],
      summary: 'Update Article Embargo',
      description:
        'Note: setting an article under whole embargo does not imply that the article will be published when the embargo will expire. You must explicitly call the publish endpoint to enable this functionality.',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        embargo_date: z
          .string()
          .meta({
            description:
              "Date when the embargo expires and the article gets published, '0' value will set up permanent embargo",
            examples: ['2018-05-22T04:04:04'],
          }),
        embargo_options: z
          .array(z.object({}))
          .meta({
            description:
              "List of embargo permissions to be associated with the article. The list must contain `id` and can also contain `group_ids`(a field that only applies to 'logged_in' permissions). The new list replaces old options in the database, and an empty list removes all permissions for this article. Administration permission has to be set up alone but logged in and IP range permissions can be set up together.",
            examples: [[{ id: 1321 }, { id: 3345 }, { group_ids: [4332, 5433, 678], id: 54621 }]],
          })
          .exactOptional(),
        embargo_reason: z
          .string()
          .meta({ description: 'Reason for setting embargo', examples: [''] })
          .exactOptional(),
        embargo_title: z
          .string()
          .meta({ description: 'Title for embargo', examples: ['File(s) under embargo'] })
          .exactOptional(),
        embargo_type: z
          .enum(['article', 'file'])
          .meta({
            description:
              'Embargo can be enabled at the article or the file level. Possible values: article, file',
            examples: ['file'],
          }),
        is_embargoed: z.boolean().meta({ description: 'Embargo status', examples: [true] }),
      }),
    ),
  deleteAccountArticlesArticleIdEmbargo: oc
    .route({
      method: 'DELETE',
      path: '/account/articles/{article_id}/embargo',
      tags: ['articles'],
      summary: 'Delete Article Embargo',
      description: 'Will lift the embargo for the specified article',
      successStatus: 204,
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
  getAccountArticlesArticleIdFiles: oc
    .route({
      method: 'GET',
      path: '/account/articles/{article_id}/files',
      tags: ['articles'],
      summary: 'List article files',
      description: 'List private files',
      successDescription: 'OK. Article files list',
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(PrivateFileSchema)),
  postAccountArticlesArticleIdFiles: oc
    .route({
      method: 'POST',
      path: '/account/articles/{article_id}/files',
      tags: ['articles'],
      summary: 'Initiate Upload',
      description:
        'Initiate a new file upload within the article. Either use the link property to point to an existing file that resides elsewhere and will not be uploaded to Figshare or use the other 3 parameters (md5, name, size).',
      successStatus: 201,
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        link: z
          .string()
          .meta({
            description: 'Url for an existing file that will not be uploaded to Figshare',
            examples: ['http://figshare.com/file.txt'],
          })
          .exactOptional(),
        md5: z
          .string()
          .meta({
            description: 'MD5 sum pre-computed on client side.',
            examples: ['6c16e6e7d7587bd078e5117dda01d565'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'File name including the extension; can be omitted only for linked files.',
            examples: ['test.py'],
          })
          .exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'File size in bytes; can be omitted only for linked files.',
            examples: [70],
          })
          .exactOptional(),
      }),
    )
    .output(LocationSchema),
  getAccountArticlesArticleIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/account/articles/{article_id}/files/{file_id}',
      tags: ['articles'],
      summary: 'Single File',
      description: 'View details of file for specified article',
      successDescription: 'OK. Article private file',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(PrivateFileSchema),
  postAccountArticlesArticleIdFilesFileId: oc
    .route({
      method: 'POST',
      path: '/account/articles/{article_id}/files/{file_id}',
      tags: ['articles'],
      summary: 'Complete Upload',
      description: 'Complete file upload',
      successStatus: 202,
      successDescription: 'Accepted',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
  deleteAccountArticlesArticleIdFilesFileId: oc
    .route({
      method: 'DELETE',
      path: '/account/articles/{article_id}/files/{file_id}',
      tags: ['articles'],
      summary: 'File Delete',
      description: 'Complete file upload',
      successStatus: 204,
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
  getAccountArticlesArticleIdPrivateLinks: oc
    .route({
      method: 'GET',
      path: '/account/articles/{article_id}/private_links',
      tags: ['articles'],
      summary: 'List private links',
      description: 'List private links',
      successDescription: 'OK. Article private links',
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(PrivateLinkSchema)),
  postAccountArticlesArticleIdPrivateLinks: oc
    .route({
      method: 'POST',
      path: '/account/articles/{article_id}/private_links',
      tags: ['articles'],
      summary: 'Create private link',
      description: 'Create new private link for this article',
      successStatus: 201,
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        expires_date: z
          .string()
          .meta({
            description:
              'Date when this private link should expire - optional. By default private links expire in 365 days.',
            examples: ['2018-02-22 22:22:22'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description:
              'Optional, default true. Set to false to give private link users editing rights for this collection.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(PrivateLinkResponseSchema),
  putAccountArticlesArticleIdPrivateLinksLinkId: oc
    .route({
      method: 'PUT',
      path: '/account/articles/{article_id}/private_links/{link_id}',
      tags: ['articles'],
      summary: 'Update private link',
      description: 'Update existing private link for this article',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        link_id: z.string(),
        expires_date: z
          .string()
          .meta({
            description:
              'Date when this private link should expire - optional. By default private links expire in 365 days.',
            examples: ['2018-02-22 22:22:22'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description:
              'Optional, default true. Set to false to give private link users editing rights for this collection.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
  deleteAccountArticlesArticleIdPrivateLinksLinkId: oc
    .route({
      method: 'DELETE',
      path: '/account/articles/{article_id}/private_links/{link_id}',
      tags: ['articles'],
      summary: 'Disable private link',
      description: 'Disable/delete private link for this article',
      successStatus: 204,
    })
    .input(
      z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)), link_id: z.string() }),
    ),
  postAccountArticlesArticleIdPublish: oc
    .route({
      method: 'POST',
      path: '/account/articles/{article_id}/publish',
      tags: ['articles'],
      summary: 'Private Article Publish',
      description:
        '- If the whole article is under embargo, it will not be published immediately, but when the embargo expires or is lifted.\n- When an article is published, a new public version will be generated. Any further updates to the article will affect the private article data. In order to make these changes publicly visible, an explicit publish operation is needed.',
      successStatus: 201,
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(LocationSchema),
  postAccountArticlesArticleIdReserveDoi: oc
    .route({
      method: 'POST',
      path: '/account/articles/{article_id}/reserve_doi',
      tags: ['articles'],
      summary: 'Private Article Reserve DOI',
      description: 'Reserve DOI for article',
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(ArticleDOISchema),
  postAccountArticlesArticleIdReserveHandle: oc
    .route({
      method: 'POST',
      path: '/account/articles/{article_id}/reserve_handle',
      tags: ['articles'],
      summary: 'Private Article Reserve Handle',
      description: 'Reserve Handle for article',
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(ArticleHandleSchema),
  postAccountArticlesArticleIdResource: oc
    .route({
      method: 'POST',
      path: '/account/articles/{article_id}/resource',
      tags: ['articles'],
      summary: 'Private Article Resource',
      description: 'Edit article resource data.',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        doi: z.string().default('').meta({ description: 'DOI of resource item' }).exactOptional(),
        id: z
          .string()
          .max(255)
          .default('')
          .meta({ description: 'ID of resource item', examples: ['aaaa23512'] })
          .exactOptional(),
        link: z
          .string()
          .max(255)
          .default('')
          .meta({ description: 'Link of resource item', examples: ['https://docs.figshare.com'] })
          .exactOptional(),
        status: z
          .string()
          .max(100)
          .default('')
          .meta({ description: 'Status of resource item', examples: ['frozen'] })
          .exactOptional(),
        title: z
          .string()
          .max(1000)
          .default('')
          .meta({ description: 'Title of resource item', examples: ['Test title'] })
          .exactOptional(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Version of resource item', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(LocationSchema),
  putAccountArticlesArticleIdVersionsVersionId: oc
    .route({
      method: 'PUT',
      path: '/account/articles/{article_id}/versions/{version_id}/',
      tags: ['articles'],
      summary: 'Update article version',
      description:
        'Updating an article version by passing body parameters; request can also be made with the PATCH method.',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        version_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        authors: z
          .array(z.object({}))
          .default([])
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ name: 'John Doe' }, { id: 1000008 }]],
          })
          .exactOptional(),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .default([])
          .meta({
            description:
              'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
            examples: [[1, 10, 11]],
          })
          .exactOptional(),
        categories_by_source_id: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of category source ids to be associated with the article, supersedes the categories property',
            examples: [['300204', '400207']],
          })
          .exactOptional(),
        custom_fields: z
          .object({})
          .meta({
            description: 'List of key, values pairs to be associated with the article',
            examples: [{ defined_key: 'value for it' }],
          })
          .exactOptional(),
        custom_fields_list: z
          .array(CustomArticleFieldAddSchema)
          .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
          .exactOptional(),
        defined_type: z
          .string()
          .meta({
            description:
              '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
            examples: ['media'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .default('')
          .meta({
            description:
              'The article description. In a publisher case, usually this is the remote article description',
            examples: ['Test description of article'],
          })
          .exactOptional(),
        doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        funding: z
          .string()
          .default('')
          .meta({ description: 'Grant number or funding authority' })
          .exactOptional(),
        funding_list: z
          .array(FundingCreateSchema)
          .meta({ description: 'Funding creation / update items' })
          .exactOptional(),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
          })
          .exactOptional(),
        handle: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        is_metadata_record: z
          .boolean()
          .meta({ description: 'True if article has no files', examples: [true] })
          .exactOptional(),
        keywords: z
          .array(z.string())
          .default([])
          .meta({
            description: 'List of tags to be associated with the article. Tags can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        license: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'License id for this article.', examples: [1] })
          .exactOptional(),
        metadata_reason: z
          .string()
          .meta({ description: 'Article metadata reason', examples: ['hosted somewhere else'] })
          .exactOptional(),
        references: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
            examples: [['http://figshare.com', 'http://api.figshare.com']],
          })
          .exactOptional(),
        resource_doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
          })
          .exactOptional(),
        resource_title: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article title.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of tags to be associated with the article. Keywords can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        timeline: TimelineUpdateSchema.exactOptional(),
        title: z
          .string()
          .min(3)
          .max(1000)
          .meta({ description: 'Title of article', examples: ['Test article title'] })
          .exactOptional(),
      }),
    )
    .output(LocationWarningsUpdateSchema),
  putAccountArticlesArticleIdVersionsVersionIdUpdateThumb: oc
    .route({
      method: 'PUT',
      path: '/account/articles/{article_id}/versions/{version_id}/update_thumb',
      tags: ['articles'],
      summary: 'Update article version thumbnail',
      description:
        'For a given public article version update the article thumbnail by choosing one of the associated files',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        version_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        file_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'File ID', examples: [123] })
          .exactOptional(),
      }),
    ),
  postAccountAuthorsSearch: oc
    .route({
      method: 'POST',
      path: '/account/authors/search',
      tags: ['authors'],
      summary: 'Search Authors',
      description: 'Search for authors',
      successDescription: 'OK. An array of authors',
    })
    .input(PrivateAuthorsSearchSchema)
    .output(z.array(AuthorSchema)),
  getAccountAuthorsAuthorId: oc
    .route({
      method: 'GET',
      path: '/account/authors/{author_id}',
      tags: ['authors'],
      summary: 'Author details',
      description: 'View author details',
      successDescription: 'OK. Article representation',
    })
    .input(z.object({ author_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(AuthorCompleteSchema),
  getAccountCategories: oc
    .route({
      method: 'GET',
      path: '/account/categories',
      tags: ['institutions'],
      summary: 'Private Account Categories',
      description: 'List institution categories (including parent Categories)',
      successDescription: 'OK. An array of categories',
    })
    .output(z.array(CategorySchema)),
  getAccountCollections: oc
    .route({
      method: 'GET',
      path: '/account/collections',
      tags: ['collections'],
      summary: 'Private Collections List',
      description: 'List private collections',
      successDescription: 'OK. An array of collections',
    })
    .input(
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views', 'shares', 'cites'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(z.array(CollectionSchema)),
  postAccountCollections: oc
    .route({
      method: 'POST',
      path: '/account/collections',
      tags: ['collections'],
      summary: 'Create collection',
      description: 'Create a new Collection by sending collection information',
      successStatus: 201,
    })
    .input(CollectionCreateSchema)
    .output(LocationWarningsSchema),
  postAccountCollectionsSearch: oc
    .route({
      method: 'POST',
      path: '/account/collections/search',
      tags: ['collections'],
      summary: 'Private Collections Search',
      description: 'Returns a list of private Collections',
      successDescription: 'OK. An array of collections',
    })
    .input(PrivateCollectionSearchSchema)
    .output(z.array(CollectionSchema)),
  getAccountCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/account/collections/{collection_id}',
      tags: ['collections'],
      summary: 'Collection details',
      description: 'View a collection',
      successDescription: 'OK. Collection representation',
    })
    .input(z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(CollectionCompletePrivateSchema),
  putAccountCollectionsCollectionId: oc
    .route({
      method: 'PUT',
      path: '/account/collections/{collection_id}',
      tags: ['collections'],
      summary: 'Update collection',
      description: 'Update collection details; request can also be made with the PATCH method.',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        articles: z
          .array(z.int())
          .meta({
            description: 'List of articles to be associated with the collection',
            examples: [[2000001, 2000005]],
          })
          .exactOptional(),
        authors: z
          .array(z.object({}))
          .default([])
          .meta({
            description:
              'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ name: 'John Doe' }, { id: 20005 }]],
          })
          .exactOptional(),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .default([])
          .meta({
            description:
              'List of category ids to be associated with the collection (e.g [1, 23, 33, 66])',
            examples: [[1, 10, 11]],
          })
          .exactOptional(),
        categories_by_source_id: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of category source ids to be associated with the article, supersedes the categories property',
            examples: [['300204', '400207']],
          })
          .exactOptional(),
        custom_fields: z
          .object({})
          .meta({
            description: 'List of key, values pairs to be associated with the collection',
            examples: [{ defined_key: 'value for it' }],
          })
          .exactOptional(),
        custom_fields_list: z
          .array(CustomArticleFieldAddSchema)
          .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .default('')
          .meta({
            description:
              'The collection description. In a publisher case, usually this is the remote collection description',
            examples: ['Test description of collection'],
          })
          .exactOptional(),
        doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        funding: z
          .string()
          .default('')
          .meta({ description: 'Grant number or funding authority' })
          .exactOptional(),
        funding_list: z
          .array(FundingCreateSchema)
          .meta({ description: 'Funding creation / update items' })
          .exactOptional(),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
          })
          .exactOptional(),
        handle: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        keywords: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of tags to be associated with the collection. Tags can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        references: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
            examples: [['http://figshare.com', 'http://api.figshare.com']],
          })
          .exactOptional(),
        resource_doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
          })
          .exactOptional(),
        resource_id: z
          .string()
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article id',
          })
          .exactOptional(),
        resource_link: z
          .string()
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article link',
          })
          .exactOptional(),
        resource_title: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article title.',
          })
          .exactOptional(),
        resource_version: z
          .int()
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article version',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of tags to be associated with the collection. Keywords can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        timeline: TimelineUpdateSchema.exactOptional(),
        title: z
          .string()
          .min(3)
          .max(1000)
          .meta({ description: 'Title of collection', examples: ['Test collection title'] })
          .exactOptional(),
      }),
    )
    .output(LocationWarningsUpdateSchema),
  deleteAccountCollectionsCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/account/collections/{collection_id}',
      tags: ['collections'],
      summary: 'Delete collection',
      description: 'Delete n collection',
      successStatus: 204,
    })
    .input(z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
  getAccountCollectionsCollectionIdArticles: oc
    .route({
      method: 'GET',
      path: '/account/collections/{collection_id}/articles',
      tags: ['collections'],
      summary: 'List collection articles',
      description: 'List collection articles',
      successDescription: 'OK. Articles List',
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    )
    .output(z.array(ArticleSchema)),
  postAccountCollectionsCollectionIdArticles: oc
    .route({
      method: 'POST',
      path: '/account/collections/{collection_id}/articles',
      tags: ['collections'],
      summary: 'Add collection articles',
      description:
        'Associate new articles with the collection. This will add new articles to the list of already associated articles',
      successStatus: 201,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        articles: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of article' }),
          )
          .meta({ description: 'List of article ids', examples: [[2000003, 2000004]] }),
      }),
    )
    .output(LocationSchema),
  putAccountCollectionsCollectionIdArticles: oc
    .route({
      method: 'PUT',
      path: '/account/collections/{collection_id}/articles',
      tags: ['collections'],
      summary: 'Replace collection articles',
      description:
        'Associate new articles with the collection. This will remove all already associated articles and add these new ones',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        articles: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of article' }),
          )
          .meta({ description: 'List of article ids', examples: [[2000003, 2000004]] }),
      }),
    ),
  deleteAccountCollectionsCollectionIdArticlesArticleId: oc
    .route({
      method: 'DELETE',
      path: '/account/collections/{collection_id}/articles/{article_id}',
      tags: ['collections'],
      summary: 'Delete collection article',
      description: 'De-associate article from collection',
      successStatus: 204,
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
  getAccountCollectionsCollectionIdAuthors: oc
    .route({
      method: 'GET',
      path: '/account/collections/{collection_id}/authors',
      tags: ['collections'],
      summary: 'List collection authors',
      description: 'List collection authors',
      successDescription: 'OK. Embargo for article',
    })
    .input(z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(AuthorSchema)),
  postAccountCollectionsCollectionIdAuthors: oc
    .route({
      method: 'POST',
      path: '/account/collections/{collection_id}/authors',
      tags: ['collections'],
      summary: 'Add collection authors',
      description:
        'Associate new authors with the collection. This will add new authors to the list of already associated authors',
      successStatus: 201,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        authors: z
          .array(z.object({}))
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]],
          }),
      }),
    )
    .output(LocationSchema),
  putAccountCollectionsCollectionIdAuthors: oc
    .route({
      method: 'PUT',
      path: '/account/collections/{collection_id}/authors',
      tags: ['collections'],
      summary: 'Replace collection authors',
      description:
        'Associate new authors with the collection. This will remove all already associated authors and add these new ones',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        authors: z
          .array(z.object({}))
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]],
          }),
      }),
    ),
  deleteAccountCollectionsCollectionIdAuthorsAuthorId: oc
    .route({
      method: 'DELETE',
      path: '/account/collections/{collection_id}/authors/{author_id}',
      tags: ['collections'],
      summary: 'Delete collection author',
      description: 'Delete collection author',
      successStatus: 204,
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        author_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
  getAccountCollectionsCollectionIdCategories: oc
    .route({
      method: 'GET',
      path: '/account/collections/{collection_id}/categories',
      tags: ['collections'],
      summary: 'List collection categories',
      description: 'List collection categories',
      successDescription: 'OK. Categories list',
    })
    .input(z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(CategorySchema)),
  postAccountCollectionsCollectionIdCategories: oc
    .route({
      method: 'POST',
      path: '/account/collections/{collection_id}/categories',
      tags: ['collections'],
      summary: 'Add collection categories',
      description:
        'Associate new categories with the collection. This will add new categories to the list of already associated categories',
      successStatus: 201,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of category' }),
          )
          .meta({ description: 'List of category ids', examples: [[1, 10, 11]] }),
      }),
    )
    .output(LocationSchema),
  putAccountCollectionsCollectionIdCategories: oc
    .route({
      method: 'PUT',
      path: '/account/collections/{collection_id}/categories',
      tags: ['collections'],
      summary: 'Replace collection categories',
      description:
        'Associate new categories with the collection. This will remove all already associated categories and add these new ones',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of category' }),
          )
          .meta({ description: 'List of category ids', examples: [[1, 10, 11]] }),
      }),
    ),
  deleteAccountCollectionsCollectionIdCategoriesCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/account/collections/{collection_id}/categories/{category_id}',
      tags: ['collections'],
      summary: 'Delete collection category',
      description: 'De-associate category from collection',
      successStatus: 204,
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        category_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
  getAccountCollectionsCollectionIdPrivateLinks: oc
    .route({
      method: 'GET',
      path: '/account/collections/{collection_id}/private_links',
      tags: ['collections'],
      summary: 'List collection private links',
      description: 'List article private links',
      successDescription: 'OK. Collection private links',
    })
    .input(z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(PrivateLinkSchema)),
  postAccountCollectionsCollectionIdPrivateLinks: oc
    .route({
      method: 'POST',
      path: '/account/collections/{collection_id}/private_links',
      tags: ['collections'],
      summary: 'Create collection private link',
      description: 'Create new private link',
      successStatus: 201,
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        expires_date: z
          .string()
          .meta({
            description:
              'Date when this private link should expire - optional. By default private links expire in 365 days.',
            examples: ['2018-02-22 22:22:22'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description:
              'Optional, default true. Set to false to give private link users editing rights for this collection.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(PrivateLinkResponseSchema),
  putAccountCollectionsCollectionIdPrivateLinksLinkId: oc
    .route({
      method: 'PUT',
      path: '/account/collections/{collection_id}/private_links/{link_id}',
      tags: ['collections'],
      summary: 'Update collection private link',
      description: 'Update existing private link for this collection',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        link_id: z.string(),
        expires_date: z
          .string()
          .meta({
            description:
              'Date when this private link should expire - optional. By default private links expire in 365 days.',
            examples: ['2018-02-22 22:22:22'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description:
              'Optional, default true. Set to false to give private link users editing rights for this collection.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
  deleteAccountCollectionsCollectionIdPrivateLinksLinkId: oc
    .route({
      method: 'DELETE',
      path: '/account/collections/{collection_id}/private_links/{link_id}',
      tags: ['collections'],
      summary: 'Disable private link',
      description: 'Disable/delete private link for this collection',
      successStatus: 204,
    })
    .input(
      z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)), link_id: z.string() }),
    ),
  postAccountCollectionsCollectionIdPublish: oc
    .route({
      method: 'POST',
      path: '/account/collections/{collection_id}/publish',
      tags: ['collections'],
      summary: 'Private Collection Publish',
      description:
        'When a collection is published, a new public version will be generated. Any further updates to the collection will affect the private collection data. In order to make these changes publicly visible, an explicit publish operation is needed.',
      successStatus: 201,
    })
    .input(z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(LocationSchema),
  postAccountCollectionsCollectionIdReserveDoi: oc
    .route({
      method: 'POST',
      path: '/account/collections/{collection_id}/reserve_doi',
      tags: ['collections'],
      summary: 'Private Collection Reserve DOI',
      description: 'Reserve DOI for collection',
    })
    .input(z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(CollectionDOISchema),
  postAccountCollectionsCollectionIdReserveHandle: oc
    .route({
      method: 'POST',
      path: '/account/collections/{collection_id}/reserve_handle',
      tags: ['collections'],
      summary: 'Private Collection Reserve Handle',
      description: 'Reserve Handle for collection',
    })
    .input(z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(CollectionHandleSchema),
  postAccountCollectionsCollectionIdResource: oc
    .route({
      method: 'POST',
      path: '/account/collections/{collection_id}/resource',
      tags: ['collections'],
      summary: 'Private Collection Resource',
      description: 'Edit collection resource data.',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        doi: z.string().default('').meta({ description: 'DOI of resource item' }).exactOptional(),
        id: z
          .string()
          .max(255)
          .default('')
          .meta({ description: 'ID of resource item', examples: ['aaaa23512'] })
          .exactOptional(),
        link: z
          .string()
          .max(255)
          .default('')
          .meta({ description: 'Link of resource item', examples: ['https://docs.figshare.com'] })
          .exactOptional(),
        status: z
          .string()
          .max(100)
          .default('')
          .meta({ description: 'Status of resource item', examples: ['frozen'] })
          .exactOptional(),
        title: z
          .string()
          .max(1000)
          .default('')
          .meta({ description: 'Title of resource item', examples: ['Test title'] })
          .exactOptional(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Version of resource item', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(LocationSchema),
  postAccountFundingSearch: oc
    .route({
      method: 'POST',
      path: '/account/funding/search',
      tags: ['other'],
      summary: 'Search Funding',
      description: 'Search for fundings',
      successDescription: 'OK. An array of funding information',
    })
    .input(FundingSearchSchema)
    .output(z.array(FundingInformationSchema)),
  getAccountInstitution: oc
    .route({
      method: 'GET',
      path: '/account/institution',
      tags: ['institutions'],
      summary: 'Private Account Institutions',
      description: 'Account institution details',
      successDescription: 'OK. An array of institutions',
    })
    .output(InstitutionSchema),
  getAccountInstitutionAccounts: oc
    .route({
      method: 'GET',
      path: '/account/institution/accounts',
      tags: ['institutions'],
      summary: 'Private Account Institution Accounts',
      description:
        'Returns the accounts for which the account has administrative privileges (assigned and inherited).',
      successDescription: 'OK. An array of Accounts',
    })
    .input(
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        is_active: z.coerce.bigint().pipe(z.int64().min(0n).max(1n)).exactOptional(),
        institution_user_id: z.string().exactOptional(),
        email: z.string().exactOptional(),
        id_lte: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        id_gte: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      }),
    )
    .output(z.array(ShortAccountSchema)),
  postAccountInstitutionAccounts: oc
    .route({
      method: 'POST',
      path: '/account/institution/accounts',
      tags: ['institutions'],
      summary: 'Create new Institution Account',
      description: 'Create a new Account by sending account information',
      successStatus: 201,
    })
    .input(AccountCreateSchema),
  postAccountInstitutionAccountsSearch: oc
    .route({
      method: 'POST',
      path: '/account/institution/accounts/search',
      tags: ['institutions'],
      summary: 'Private Account Institution Accounts Search',
      description:
        'Returns the accounts for which the account has administrative privileges (assigned and inherited).',
      successDescription: 'OK. An array of Accounts',
    })
    .input(InstitutionAccountsSearchSchema)
    .output(z.array(ShortAccountSchema)),
  putAccountInstitutionAccountsAccountId: oc
    .route({
      method: 'PUT',
      path: '/account/institution/accounts/{account_id}',
      tags: ['institutions'],
      summary: 'Update Institution Account',
      description: 'Update Institution Account',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
          }),
        is_active: z.boolean().meta({ description: 'Is account active' }),
      }),
    ),
  getAccountInstitutionArticles: oc
    .route({
      method: 'GET',
      path: '/account/institution/articles',
      tags: ['institutions'],
      summary: 'Private Institution Articles',
      description:
        'Get Articles from own institution. User must be administrator of the institution',
      successDescription: 'OK. An array of articles belonging to the institution',
    })
    .input(
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        published_since: z.string().exactOptional(),
        modified_since: z.string().exactOptional(),
        status: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        resource_doi: z.string().exactOptional(),
        item_type: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(z.array(ArticleSchema)),
  getAccountInstitutionCustomFields: oc
    .route({
      method: 'GET',
      path: '/account/institution/custom_fields',
      tags: ['institutions'],
      summary: 'Private account institution group custom fields',
      description:
        'Returns the custom fields in the group the user belongs to, or the ones in the group specified, if the user has access.',
      successDescription: 'OK. An array of custom fields',
    })
    .input(z.object({ group_id: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
    .output(z.array(ShortCustomFieldSchema)),
  postAccountInstitutionCustomFieldsCustomFieldIdItemsUpload: oc
    .route({
      method: 'POST',
      path: '/account/institution/custom_fields/{custom_field_id}/items/upload',
      tags: ['institutions'],
      summary: 'Custom fields values files upload',
      description:
        'Uploads a CSV containing values for a specific custom field of type <b>dropdown_large_list</b>. More details in the <a href="#custom_fields">Custom Fields section</a>',
    })
    .input(z.object({ custom_field_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.object({}).meta({ examples: [{ code: 200, message: 'OK' }] })),
  getAccountInstitutionEmbargoOptions: oc
    .route({
      method: 'GET',
      path: '/account/institution/embargo_options',
      tags: ['institutions'],
      summary: 'Private Account Institution embargo options',
      description: 'Account institution embargo options details',
      successDescription: 'OK. An array of embargo options',
    })
    .output(z.array(GroupEmbargoOptionsSchema)),
  getAccountInstitutionGroups: oc
    .route({
      method: 'GET',
      path: '/account/institution/groups',
      tags: ['institutions'],
      summary: 'Private Account Institution Groups',
      description:
        'Returns the groups for which the account has administrative privileges (assigned and inherited).',
      successDescription: 'OK. An array of Groups',
    })
    .output(z.array(GroupSchema)),
  getAccountInstitutionGroupsGroupIdEmbargoOptions: oc
    .route({
      method: 'GET',
      path: '/account/institution/groups/{group_id}/embargo_options',
      tags: ['institutions'],
      summary: 'Private Account Institution Group Embargo Options',
      description: 'Account institution group embargo options details',
      successDescription: 'OK. An array of embargo options',
    })
    .input(z.object({ group_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(GroupEmbargoOptionsSchema)),
  getAccountInstitutionReviewCurationId: oc
    .route({
      method: 'GET',
      path: '/account/institution/review/{curation_id}',
      tags: ['institutions'],
      summary: 'Institution Curation Review',
      description: 'Retrieve a certain curation review by its ID',
      successDescription: 'OK. A curation review.',
    })
    .input(z.object({ curation_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(CurationDetailSchema),
  getAccountInstitutionReviewCurationIdComments: oc
    .route({
      method: 'GET',
      path: '/account/institution/review/{curation_id}/comments',
      tags: ['institutions'],
      summary: 'Institution Curation Review Comments',
      description: "Retrieve a certain curation review's comments.",
      successDescription: "OK. A curation review's comments.",
    })
    .input(
      z.object({
        curation_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    )
    .output(CurationCommentSchema),
  postAccountInstitutionReviewCurationIdComments: oc
    .route({
      method: 'POST',
      path: '/account/institution/review/{curation_id}/comments',
      tags: ['institutions'],
      summary: 'POST Institution Curation Review Comment',
      description: 'Add a new comment to the review.',
      successDescription: 'OK.',
    })
    .input(
      z.object({
        curation_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        text: z
          .string()
          .min(1)
          .max(2000)
          .meta({ description: 'The contents/value of the comment' }),
      }),
    ),
  getAccountInstitutionReviews: oc
    .route({
      method: 'GET',
      path: '/account/institution/reviews',
      tags: ['institutions'],
      summary: 'Institution Curation Reviews',
      description: 'Retrieve a list of curation reviews for this institution',
      successDescription: 'OK. A list of curation reviews.',
    })
    .input(
      z.object({
        group_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        article_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        status: z.enum(['pending', 'approved', 'rejected', 'closed']).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    )
    .output(CurationSchema),
  getAccountInstitutionRoles: oc
    .route({
      method: 'GET',
      path: '/account/institution/roles',
      tags: ['institutions'],
      summary: 'Private Account Institution Roles',
      description: 'Returns the roles available for groups and the institution group.',
      successDescription: 'OK. An array of Roles',
    })
    .output(z.array(RoleSchema)),
  getAccountInstitutionRolesAccountId: oc
    .route({
      method: 'GET',
      path: '/account/institution/roles/{account_id}',
      tags: ['institutions'],
      summary: 'List Institution Account Group Roles',
      description: 'List Institution Account Group Roles',
      successDescription: 'OK. Account Group Roles',
    })
    .input(z.object({ account_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(AccountGroupRolesSchema),
  postAccountInstitutionRolesAccountId: oc
    .route({
      method: 'POST',
      path: '/account/institution/roles/{account_id}',
      tags: ['institutions'],
      summary: 'Add Institution Account Group Roles',
      description: 'Add Institution Account Group Roles',
      successStatus: 201,
    })
    .input(z.object({ account_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
  deleteAccountInstitutionRolesAccountIdGroupIdRoleId: oc
    .route({
      method: 'DELETE',
      path: '/account/institution/roles/{account_id}/{group_id}/{role_id}',
      tags: ['institutions'],
      summary: 'Delete Institution Account Group Role',
      description: 'Delete Institution Account Group Role',
      successStatus: 204,
    })
    .input(
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        group_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        role_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
  getAccountInstitutionUsersAccountId: oc
    .route({
      method: 'GET',
      path: '/account/institution/users/{account_id}',
      tags: ['institutions'],
      summary: 'Private Account Institution User',
      description: 'Retrieve institution user information using the account_id',
      successDescription: 'OK. User representation',
    })
    .input(z.object({ account_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(UserSchema),
  getAccountLicenses: oc
    .route({
      method: 'GET',
      path: '/account/licenses',
      tags: ['other'],
      summary: 'Private Account Licenses',
      description:
        "This is a private endpoint that requires OAuth. It will return a list with figshare public licenses AND licenses defined for account's institution.",
      successDescription: 'OK. An array of personal licenses',
    })
    .output(z.array(LicenseSchema)),
  getAccountProjects: oc
    .route({
      method: 'GET',
      path: '/account/projects',
      tags: ['projects'],
      summary: 'Private Projects',
      description: 'List private projects',
      successDescription: 'OK. An array of projects',
    })
    .input(
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        storage: z.enum(['group', 'individual']).exactOptional(),
        roles: z.string().exactOptional(),
      }),
    )
    .output(z.array(ProjectPrivateSchema)),
  postAccountProjects: oc
    .route({
      method: 'POST',
      path: '/account/projects',
      tags: ['projects'],
      summary: 'Create project',
      description: 'Create a new project',
      successStatus: 201,
    })
    .input(ProjectCreateSchema)
    .output(CreateProjectResponseSchema),
  postAccountProjectsSearch: oc
    .route({
      method: 'POST',
      path: '/account/projects/search',
      tags: ['projects'],
      summary: 'Private Projects search',
      description: 'Search inside the private projects',
      successDescription: 'OK. An array of projects',
    })
    .input(ProjectsSearchSchema)
    .output(z.array(ProjectPrivateSchema)),
  getAccountProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/account/projects/{project_id}',
      tags: ['projects'],
      summary: 'View project details',
      description: 'View a private project',
      successDescription: 'OK. Project representation',
    })
    .input(z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(ProjectCompletePrivateSchema),
  putAccountProjectsProjectId: oc
    .route({
      method: 'PUT',
      path: '/account/projects/{project_id}',
      tags: ['projects'],
      summary: 'Update project',
      description:
        'Updating an project by passing body parameters; request can also be made with the PATCH method.',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        custom_fields: z
          .object({})
          .meta({
            description: 'List of key, values pairs to be associated with the project',
            examples: [{ defined_key: 'value for it' }],
          })
          .exactOptional(),
        custom_fields_list: z
          .array(CustomArticleFieldAddSchema)
          .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .meta({ description: 'Project description', examples: ['project description'] })
          .exactOptional(),
        funding: z
          .string()
          .meta({
            description:
              'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
            examples: [''],
          })
          .exactOptional(),
        funding_list: z
          .array(FundingCreateSchema)
          .meta({ description: 'Funding creation / update items' })
          .exactOptional(),
        title: z
          .string()
          .min(3)
          .max(1000)
          .meta({
            description: 'The title for this project - mandatory. 3 - 1000 characters.',
            examples: ['project title'],
          })
          .exactOptional(),
      }),
    ),
  deleteAccountProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/account/projects/{project_id}',
      tags: ['projects'],
      summary: 'Delete project',
      description:
        'A project can be deleted only if: - it is not public - it does not have public articles.\n\nWhen an individual project is deleted, all the articles are moved to my data of each owner.\n\nWhen a group project is deleted, all the articles and files are deleted as well. Only project owner, group admin and above can delete a project.\n',
      successStatus: 204,
    })
    .input(z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
  getAccountProjectsProjectIdArticles: oc
    .route({
      method: 'GET',
      path: '/account/projects/{project_id}/articles',
      tags: ['projects'],
      summary: 'List project articles',
      description: 'List project articles',
      successDescription: 'OK. List of articles',
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    )
    .output(z.array(ArticleSchema)),
  postAccountProjectsProjectIdArticles: oc
    .route({
      method: 'POST',
      path: '/account/projects/{project_id}/articles',
      tags: ['projects'],
      summary: 'Create project article',
      description: 'Create a new Article and associate it with this project',
      successStatus: 201,
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        authors: z
          .array(z.object({}))
          .default([])
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ name: 'John Doe' }, { id: 1000008 }]],
          })
          .exactOptional(),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .default([])
          .meta({
            description:
              'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
            examples: [[1, 10, 11]],
          })
          .exactOptional(),
        categories_by_source_id: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of category source ids to be associated with the article, supersedes the categories property',
            examples: [['300204', '400207']],
          })
          .exactOptional(),
        custom_fields: z
          .object({})
          .meta({
            description: 'List of key, values pairs to be associated with the article',
            examples: [{ defined_key: 'value for it' }],
          })
          .exactOptional(),
        custom_fields_list: z
          .array(CustomArticleFieldAddSchema)
          .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
          .exactOptional(),
        defined_type: z
          .string()
          .meta({
            description:
              '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
            examples: ['media'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .default('')
          .meta({
            description:
              'The article description. In a publisher case, usually this is the remote article description',
            examples: ['Test description of article'],
          })
          .exactOptional(),
        doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        funding: z
          .string()
          .default('')
          .meta({ description: 'Grant number or funding authority' })
          .exactOptional(),
        funding_list: z
          .array(FundingCreateSchema)
          .meta({ description: 'Funding creation / update items' })
          .exactOptional(),
        handle: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        keywords: z
          .array(z.string())
          .default([])
          .meta({
            description: 'List of tags to be associated with the article. Tags can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        license: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'License id for this article.', examples: [1] })
          .exactOptional(),
        references: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
            examples: [['http://figshare.com', 'http://api.figshare.com']],
          })
          .exactOptional(),
        resource_doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
          })
          .exactOptional(),
        resource_title: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article title.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of tags to be associated with the article. Keywords can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        timeline: TimelineUpdateSchema.exactOptional(),
        title: z
          .string()
          .min(3)
          .max(1000)
          .meta({ description: 'Title of article', examples: ['Test article title'] }),
      }),
    )
    .output(LocationWarningsSchema),
  getAccountProjectsProjectIdArticlesArticleId: oc
    .route({
      method: 'GET',
      path: '/account/projects/{project_id}/articles/{article_id}',
      tags: ['projects'],
      summary: 'Project article details',
      description: 'Project article details',
      successDescription: 'OK. Article representation',
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(ProjectArticleSchema),
  deleteAccountProjectsProjectIdArticlesArticleId: oc
    .route({
      method: 'DELETE',
      path: '/account/projects/{project_id}/articles/{article_id}',
      tags: ['projects'],
      summary: 'Delete project article',
      description: 'Delete project article',
      successStatus: 204,
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
  getAccountProjectsProjectIdArticlesArticleIdFiles: oc
    .route({
      method: 'GET',
      path: '/account/projects/{project_id}/articles/{article_id}/files',
      tags: ['projects'],
      summary: 'Project article list files',
      description: 'List article files',
      successDescription: 'OK. List of files',
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(z.array(PrivateFileSchema)),
  getAccountProjectsProjectIdArticlesArticleIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/account/projects/{project_id}/articles/{article_id}/files/{file_id}',
      tags: ['projects'],
      summary: 'Project article file details',
      description: 'Project article file details',
      successDescription: 'OK. File representation',
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(PrivateFileSchema),
  getAccountProjectsProjectIdCollaborators: oc
    .route({
      method: 'GET',
      path: '/account/projects/{project_id}/collaborators',
      tags: ['projects'],
      summary: 'List project collaborators',
      description: 'List Project collaborators and invited users',
      successDescription: 'OK. List of Collaborators',
    })
    .input(z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(ProjectCollaboratorSchema)),
  postAccountProjectsProjectIdCollaborators: oc
    .route({
      method: 'POST',
      path: '/account/projects/{project_id}/collaborators',
      tags: ['projects'],
      summary: 'Invite project collaborators',
      description: 'Invite users to collaborate on project or view the project',
      successStatus: 201,
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        comment: z
          .string()
          .meta({
            description: 'Text sent when inviting the user to the project',
            examples: ['hey'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'Collaborator email', examples: ['user@domain.com'] })
          .exactOptional(),
        role_name: z
          .enum(['viewer', 'collaborator'])
          .meta({
            description: 'Role of the the collaborator inside the project',
            examples: ['viewer'],
          }),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'User id of the collaborator', examples: [100008] })
          .exactOptional(),
      }),
    )
    .output(ResponseMessageSchema),
  deleteAccountProjectsProjectIdCollaboratorsUserId: oc
    .route({
      method: 'DELETE',
      path: '/account/projects/{project_id}/collaborators/{user_id}',
      tags: ['projects'],
      summary: 'Remove project collaborator',
      description: 'Remove project collaborator',
      successStatus: 204,
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        user_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
  postAccountProjectsProjectIdLeave: oc
    .route({
      method: 'POST',
      path: '/account/projects/{project_id}/leave',
      tags: ['projects'],
      summary: 'Private Project Leave',
      description: "Please note: project's owner cannot leave the project.",
      successStatus: 204,
    })
    .input(z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
  getAccountProjectsProjectIdNotes: oc
    .route({
      method: 'GET',
      path: '/account/projects/{project_id}/notes',
      tags: ['projects'],
      summary: 'List project notes',
      description: 'List project notes',
      successDescription: 'OK. List of project notes',
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    )
    .output(z.array(ProjectNoteSchema)),
  postAccountProjectsProjectIdNotes: oc
    .route({
      method: 'POST',
      path: '/account/projects/{project_id}/notes',
      tags: ['projects'],
      summary: 'Create project note',
      description: 'Create a new project note',
      successStatus: 201,
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        text: z
          .string()
          .min(3)
          .meta({ description: 'Text of the note', examples: ['note to remember'] }),
      }),
    )
    .output(LocationSchema),
  getAccountProjectsProjectIdNotesNoteId: oc
    .route({
      method: 'GET',
      path: '/account/projects/{project_id}/notes/{note_id}',
      tags: ['projects'],
      summary: 'Project note details',
      successDescription: 'OK. Note representation',
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        note_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(ProjectNotePrivateSchema),
  putAccountProjectsProjectIdNotesNoteId: oc
    .route({
      method: 'PUT',
      path: '/account/projects/{project_id}/notes/{note_id}',
      tags: ['projects'],
      summary: 'Update project note',
      successStatus: 205,
      successDescription: 'Reset Content',
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        note_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        text: z
          .string()
          .min(3)
          .meta({ description: 'Text of the note', examples: ['note to remember'] }),
      }),
    ),
  deleteAccountProjectsProjectIdNotesNoteId: oc
    .route({
      method: 'DELETE',
      path: '/account/projects/{project_id}/notes/{note_id}',
      tags: ['projects'],
      summary: 'Delete project note',
      successStatus: 204,
    })
    .input(
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        note_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
  postAccountProjectsProjectIdPublish: oc
    .route({
      method: 'POST',
      path: '/account/projects/{project_id}/publish',
      tags: ['projects'],
      summary: 'Private Project Publish',
      description: 'Publish a project. Possible after all items inside it are public',
    })
    .input(z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(ResponseMessageSchema),
  getArticles: oc
    .route({
      method: 'GET',
      path: '/articles',
      tags: ['articles'],
      summary: 'Public Articles',
      description: 'Returns a list of public articles',
      successDescription: 'OK. An array of articles',
    })
    .input(
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        published_since: z.string().exactOptional(),
        modified_since: z.string().exactOptional(),
        group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        resource_doi: z.string().exactOptional(),
        item_type: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        doi: z.string().exactOptional(),
        handle: z.string().exactOptional(),
      }),
    )
    .output(z.array(ArticleSchema)),
  postArticlesSearch: oc
    .route({
      method: 'POST',
      path: '/articles/search',
      tags: ['articles'],
      summary: 'Public Articles Search',
      description: 'Returns a list of public articles, filtered by the search parameters',
      successDescription: 'OK. An array of articles',
    })
    .input(ArticleSearchSchema)
    .output(z.array(ArticleWithProjectSchema)),
  getArticlesArticleId: oc
    .route({
      method: 'GET',
      path: '/articles/{article_id}',
      tags: ['articles'],
      summary: 'View article details',
      description: 'View an article',
      successDescription: 'OK. Article representation',
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(ArticleCompleteSchema),
  getArticlesArticleIdFiles: oc
    .route({
      method: 'GET',
      path: '/articles/{article_id}/files',
      tags: ['articles'],
      summary: 'List article files',
      description: 'Files list for article',
      successDescription: 'OK. List of article files',
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(PublicFileSchema)),
  getArticlesArticleIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/articles/{article_id}/files/{file_id}',
      tags: ['articles'],
      summary: 'Article file details',
      description: 'File by id',
      successDescription: 'OK. File representation',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(PublicFileSchema),
  getArticlesArticleIdVersions: oc
    .route({
      method: 'GET',
      path: '/articles/{article_id}/versions',
      tags: ['articles'],
      summary: 'List article versions',
      description: 'List public article versions',
      successDescription: 'OK. Article version representations',
    })
    .input(z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(ArticleVersionsSchema)),
  getArticlesArticleIdVersionsVNumber: oc
    .route({
      method: 'GET',
      path: '/articles/{article_id}/versions/{v_number}',
      tags: ['articles'],
      summary: 'Article details for version',
      description: 'Article with specified version',
      successDescription: 'OK. Article representation',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        v_number: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(ArticleCompleteSchema),
  getArticlesArticleIdVersionsVNumberConfidentiality: oc
    .route({
      method: 'GET',
      path: '/articles/{article_id}/versions/{v_number}/confidentiality',
      tags: ['articles'],
      summary: 'Public Article Confidentiality for article version',
      description:
        'Confidentiality for article version. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
      successDescription: 'OK. Confidentiality representation',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        v_number: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(ArticleConfidentialitySchema),
  getArticlesArticleIdVersionsVNumberEmbargo: oc
    .route({
      method: 'GET',
      path: '/articles/{article_id}/versions/{v_number}/embargo',
      tags: ['articles'],
      summary: 'Public Article Embargo for article version',
      description: 'Embargo for article version',
      successDescription: 'OK. Embargo representation',
    })
    .input(
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        v_number: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(ArticleEmbargoSchema),
  getCategories: oc
    .route({
      method: 'GET',
      path: '/categories',
      tags: ['other'],
      summary: 'Public Categories',
      description: 'Returns a list of public categories',
      successDescription: 'OK. An array of categories',
    })
    .output(z.array(CategorySchema)),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['collections'],
      summary: 'Public Collections',
      description: 'Returns a list of public collections',
      successDescription: 'OK. An array of collections',
    })
    .input(
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views', 'shares', 'cites'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        published_since: z.string().exactOptional(),
        modified_since: z.string().exactOptional(),
        group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        resource_doi: z.string().exactOptional(),
        doi: z.string().exactOptional(),
        handle: z.string().exactOptional(),
      }),
    )
    .output(z.array(CollectionSchema)),
  postCollectionsSearch: oc
    .route({
      method: 'POST',
      path: '/collections/search',
      tags: ['collections'],
      summary: 'Public Collections Search',
      description: 'Returns a list of public collections',
      successDescription: 'OK. An array of collections',
    })
    .input(CollectionSearchSchema)
    .output(z.array(CollectionSchema)),
  getCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}',
      tags: ['collections'],
      summary: 'Collection details',
      description: 'View a collection',
      successDescription: 'OK. Collection representation',
    })
    .input(z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(CollectionCompleteSchema),
  getCollectionsCollectionIdArticles: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/articles',
      tags: ['collections'],
      summary: 'Public Collection Articles',
      description: 'Returns a list of public collection articles',
      successDescription: 'OK. An array of articles belonging to the collection',
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    )
    .output(z.array(ArticleSchema)),
  getCollectionsCollectionIdVersions: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/versions',
      tags: ['collections'],
      summary: 'Collection Versions list',
      description: 'Returns a list of public collection Versions',
      successDescription: 'OK. An array of versions',
    })
    .input(z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(CollectionVersionsSchema)),
  getCollectionsCollectionIdVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/versions/{version_id}',
      tags: ['collections'],
      summary: 'Collection Version details',
      description: 'View details for a certain version of a collection',
      successDescription: 'OK. Collection for that version',
    })
    .input(
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        version_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(CollectionCompleteSchema),
  getFileDownloadFileId: oc
    .route({
      method: 'GET',
      path: '/file/download/{file_id}',
      tags: ['other'],
      summary: 'Public File Download',
      description: 'Starts the download of a file',
    })
    .input(z.object({ file_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
  postInstitutionHrfeedUpload: oc
    .route({
      method: 'POST',
      path: '/institution/hrfeed/upload',
      tags: ['institutions'],
      summary: 'Private Institution HRfeed Upload',
      description: 'More info in the <a href="#hr_feed">HR Feed section</a>',
    })
    .output(ResponseMessageSchema),
  getInstitutionsInstitutionStringIdArticlesFilterBy: oc
    .route({
      method: 'GET',
      path: '/institutions/{institution_string_id}/articles/filter-by',
      tags: ['institutions'],
      summary: 'Public Licenses',
      description: 'Returns a list of articles belonging to the institution',
      successDescription: 'OK. An array of articles',
    })
    .input(
      z.object({
        institution_string_id: z.string(),
        resource_id: z.string(),
        filename: z.string(),
      }),
    )
    .output(z.array(ArticleSchema)),
  getItemTypes: oc
    .route({
      method: 'GET',
      path: '/item_types',
      tags: ['other'],
      summary: 'Item Types',
      description:
        'Returns the list of Item Types of the requested group. If no user is authenticated, returns the item types available for Figshare.',
      successDescription: 'OK. An array of item types',
    })
    .input(
      z.object({ group_id: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional() }),
    )
    .output(z.array(ItemTypeSchema)),
  getLicenses: oc
    .route({
      method: 'GET',
      path: '/licenses',
      tags: ['other'],
      summary: 'Public Licenses',
      description: 'Returns a list of public licenses',
      successDescription: 'OK. An array of licenses',
    })
    .output(z.array(LicenseSchema)),
  getProjects: oc
    .route({
      method: 'GET',
      path: '/projects',
      tags: ['projects'],
      summary: 'Public Projects',
      description: 'Returns a list of public projects',
      successDescription: 'OK. An array of projects',
    })
    .input(
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        published_since: z.string().exactOptional(),
        group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(z.array(ProjectSchema)),
  postProjectsSearch: oc
    .route({
      method: 'POST',
      path: '/projects/search',
      tags: ['projects'],
      summary: 'Public Projects Search',
      description: 'Returns a list of public articles',
      successDescription: 'OK. An array of projects',
    })
    .input(ProjectsSearchSchema)
    .output(z.array(ProjectSchema)),
  getProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}',
      tags: ['projects'],
      summary: 'Public Project',
      description: 'View a project',
      successDescription: 'OK. Project representation',
    })
    .input(z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(ProjectCompleteSchema),
  getProjectsProjectIdArticles: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/articles',
      tags: ['projects'],
      summary: 'Public Project Articles',
      description: 'List articles in project',
      successDescription: 'OK. Project articles list',
    })
    .input(z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(z.array(ArticleSchema)),
}
