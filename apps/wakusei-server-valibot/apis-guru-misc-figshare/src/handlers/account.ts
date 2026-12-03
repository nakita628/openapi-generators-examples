import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountCreateSchema,
  AccountGroupRolesSchema,
  AccountReportSchema,
  AccountSchema,
  ArticleCompletePrivateSchema,
  ArticleConfidentialitySchema,
  ArticleCreateSchema,
  ArticleDOISchema,
  ArticleEmbargoSchema,
  ArticleHandleSchema,
  ArticleSchema,
  ArticleWithProjectSchema,
  AuthorCompleteSchema,
  AuthorSchema,
  CategorySchema,
  CollectionCompletePrivateSchema,
  CollectionCreateSchema,
  CollectionDOISchema,
  CollectionHandleSchema,
  CollectionSchema,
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
  ProjectCreateSchema,
  ProjectNotePrivateSchema,
  ProjectNoteSchema,
  ProjectPrivateSchema,
  ProjectsSearchSchema,
  ResponseMessageSchema,
  RoleSchema,
  ShortAccountSchema,
  ShortCustomFieldSchema,
  TimelineUpdateSchema,
  UserSchema,
} from '../components'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['other'],
    summary: 'Private Account information',
    description: 'Account information for token/personal token',
    successDescription: 'OK. Account representation',
  })
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountArticles = os
  .route({
    method: 'GET',
    path: '/account/articles',
    tags: ['articles'],
    summary: 'Private Articles',
    description: 'Get Own Articles',
    successDescription: 'OK. An array of articles belonging to the account',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
    }),
  )
  .output(v.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountArticles = os
  .route({
    method: 'POST',
    path: '/account/articles',
    tags: ['articles'],
    summary: 'Create new Article',
    description: 'Create a new Article by sending article information',
    successStatus: 201,
  })
  .input(ArticleCreateSchema)
  .output(LocationWarningsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountArticlesExport = os
  .route({
    method: 'GET',
    path: '/account/articles/export',
    tags: ['articles'],
    summary: 'Account Article Report',
    description:
      'Return status on all reports generated for the account from the oauth credentials',
    successDescription: 'OK. An array of account report entries',
  })
  .input(
    v.object({
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(v.array(AccountReportSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountArticlesExport = os
  .route({
    method: 'POST',
    path: '/account/articles/export',
    tags: ['articles'],
    summary: 'Initiate a new Report',
    description:
      'Initiate a new Article Report for this Account. There is a limit of 1 report per day.',
    successDescription: 'OK. AccountReport created.',
  })
  .output(AccountReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountArticlesSearch = os
  .route({
    method: 'POST',
    path: '/account/articles/search',
    tags: ['articles'],
    summary: 'Private Articles search',
    description: 'Returns a list of private articles filtered by the search parameters',
    successDescription: 'OK. An array of articles',
  })
  .input(PrivateArticleSearchSchema)
  .output(v.array(ArticleWithProjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountArticlesArticleId = os
  .route({
    method: 'GET',
    path: '/account/articles/{article_id}',
    tags: ['articles'],
    summary: 'Article details',
    description: 'View a private article',
    successDescription: 'OK. Article representation',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ArticleCompletePrivateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountArticlesArticleId = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      authors: v.optional(
        v.pipe(
          v.optional(v.array(v.object({})), []),
          v.description(
            'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
          ),
          v.metadata({ examples: [[{ name: 'John Doe' }, { id: 1000008 }]] }),
        ),
      ),
      categories: v.optional(
        v.pipe(
          v.optional(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            [],
          ),
          v.description(
            'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
          ),
          v.metadata({ examples: [[1, 10, 11]] }),
        ),
      ),
      categories_by_source_id: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of category source ids to be associated with the article, supersedes the categories property',
          ),
          v.metadata({ examples: [['300204', '400207']] }),
        ),
      ),
      custom_fields: v.optional(
        v.pipe(
          v.object({}),
          v.description('List of key, values pairs to be associated with the article'),
          v.metadata({ examples: [{ defined_key: 'value for it' }] }),
        ),
      ),
      custom_fields_list: v.optional(
        v.pipe(
          v.array(CustomArticleFieldAddSchema),
          v.description('List of custom fields values, supersedes custom_fields parameter'),
        ),
      ),
      defined_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
          ),
          v.metadata({ examples: ['media'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(10000)), ''),
          v.description(
            'The article description. In a publisher case, usually this is the remote article description',
          ),
          v.metadata({ examples: ['Test description of article'] }),
        ),
      ),
      doi: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          ),
        ),
      ),
      funding: v.optional(
        v.pipe(v.optional(v.string(), ''), v.description('Grant number or funding authority')),
      ),
      funding_list: v.optional(
        v.pipe(v.array(FundingCreateSchema), v.description('Funding creation / update items')),
      ),
      group_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
          ),
        ),
      ),
      handle: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          ),
        ),
      ),
      is_metadata_record: v.optional(
        v.pipe(
          v.boolean(),
          v.description('True if article has no files'),
          v.metadata({ examples: [true] }),
        ),
      ),
      keywords: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('List of tags to be associated with the article. Tags can be used instead'),
          v.metadata({ examples: [['tag1', 'tag2']] }),
        ),
      ),
      license: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('License id for this article.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      metadata_reason: v.optional(
        v.pipe(
          v.string(),
          v.description('Article metadata reason'),
          v.metadata({ examples: ['hosted somewhere else'] }),
        ),
      ),
      references: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
          ),
          v.metadata({ examples: [['http://figshare.com', 'http://api.figshare.com']] }),
        ),
      ),
      resource_doi: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
          ),
        ),
      ),
      resource_title: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable to regular users. In a publisher case, this is the publisher article title.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of tags to be associated with the article. Keywords can be used instead',
          ),
          v.metadata({ examples: [['tag1', 'tag2']] }),
        ),
      ),
      timeline: v.optional(TimelineUpdateSchema),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
          v.description('Title of article'),
          v.metadata({ examples: ['Test article title'] }),
        ),
      ),
    }),
  )
  .output(LocationWarningsUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountArticlesArticleId = os
  .route({
    method: 'DELETE',
    path: '/account/articles/{article_id}',
    tags: ['articles'],
    summary: 'Delete article',
    description: 'Delete an article',
    successStatus: 204,
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountArticlesArticleIdAuthors = os
  .route({
    method: 'GET',
    path: '/account/articles/{article_id}/authors',
    tags: ['articles'],
    summary: 'List article authors',
    description: 'List article authors',
    successDescription: 'OK. Authors list for article',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(AuthorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountArticlesArticleIdAuthors = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      authors: v.pipe(
        v.array(v.object({})),
        v.description(
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        ),
        v.metadata({ examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountArticlesArticleIdAuthors = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      authors: v.pipe(
        v.array(v.object({})),
        v.description(
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        ),
        v.metadata({ examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountArticlesArticleIdAuthorsAuthorId = os
  .route({
    method: 'DELETE',
    path: '/account/articles/{article_id}/authors/{author_id}',
    tags: ['articles'],
    summary: 'Delete article author',
    description: 'De-associate author from article',
    successStatus: 204,
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      author_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountArticlesArticleIdCategories = os
  .route({
    method: 'GET',
    path: '/account/articles/{article_id}/categories',
    tags: ['articles'],
    summary: 'List article categories',
    description: 'List article categories',
    successDescription: 'OK. Article categories',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(CategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountArticlesArticleIdCategories = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      categories: v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Id of category'),
          ),
        ),
        v.description('List of category ids'),
        v.metadata({ examples: [[1, 10, 11]] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountArticlesArticleIdCategories = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      categories: v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Id of category'),
          ),
        ),
        v.description('List of category ids'),
        v.metadata({ examples: [[1, 10, 11]] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountArticlesArticleIdCategoriesCategoryId = os
  .route({
    method: 'DELETE',
    path: '/account/articles/{article_id}/categories/{category_id}',
    tags: ['articles'],
    summary: 'Delete article category',
    description: 'De-associate category from article',
    successStatus: 204,
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      category_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountArticlesArticleIdConfidentiality = os
  .route({
    method: 'GET',
    path: '/account/articles/{article_id}/confidentiality',
    tags: ['articles'],
    summary: 'Article confidentiality details',
    description:
      'View confidentiality settings. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
    successDescription: 'OK. Article categories',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ArticleConfidentialitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountArticlesArticleIdConfidentiality = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      reason: v.pipe(v.string(), v.description('Reason for confidentiality')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountArticlesArticleIdConfidentiality = os
  .route({
    method: 'DELETE',
    path: '/account/articles/{article_id}/confidentiality',
    tags: ['articles'],
    summary: 'Delete article confidentiality',
    description:
      'Delete confidentiality settings. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
    successStatus: 204,
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountArticlesArticleIdEmbargo = os
  .route({
    method: 'GET',
    path: '/account/articles/{article_id}/embargo',
    tags: ['articles'],
    summary: 'Article Embargo Details',
    description: 'View a private article embargo details',
    successDescription: 'OK. Embargo for article',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ArticleEmbargoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountArticlesArticleIdEmbargo = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      embargo_date: v.pipe(
        v.string(),
        v.description(
          "Date when the embargo expires and the article gets published, '0' value will set up permanent embargo",
        ),
        v.metadata({ examples: ['2018-05-22T04:04:04'] }),
      ),
      embargo_options: v.optional(
        v.pipe(
          v.array(v.object({})),
          v.description(
            "List of embargo permissions to be associated with the article. The list must contain `id` and can also contain `group_ids`(a field that only applies to 'logged_in' permissions). The new list replaces old options in the database, and an empty list removes all permissions for this article. Administration permission has to be set up alone but logged in and IP range permissions can be set up together.",
          ),
          v.metadata({
            examples: [[{ id: 1321 }, { id: 3345 }, { group_ids: [4332, 5433, 678], id: 54621 }]],
          }),
        ),
      ),
      embargo_reason: v.optional(
        v.pipe(
          v.string(),
          v.description('Reason for setting embargo'),
          v.metadata({ examples: [''] }),
        ),
      ),
      embargo_title: v.optional(
        v.pipe(
          v.string(),
          v.description('Title for embargo'),
          v.metadata({ examples: ['File(s) under embargo'] }),
        ),
      ),
      embargo_type: v.pipe(
        v.picklist(['article', 'file']),
        v.description(
          'Embargo can be enabled at the article or the file level. Possible values: article, file',
        ),
        v.metadata({ examples: ['file'] }),
      ),
      is_embargoed: v.pipe(
        v.boolean(),
        v.description('Embargo status'),
        v.metadata({ examples: [true] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountArticlesArticleIdEmbargo = os
  .route({
    method: 'DELETE',
    path: '/account/articles/{article_id}/embargo',
    tags: ['articles'],
    summary: 'Delete Article Embargo',
    description: 'Will lift the embargo for the specified article',
    successStatus: 204,
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountArticlesArticleIdFiles = os
  .route({
    method: 'GET',
    path: '/account/articles/{article_id}/files',
    tags: ['articles'],
    summary: 'List article files',
    description: 'List private files',
    successDescription: 'OK. Article files list',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(PrivateFileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountArticlesArticleIdFiles = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description('Url for an existing file that will not be uploaded to Figshare'),
          v.metadata({ examples: ['http://figshare.com/file.txt'] }),
        ),
      ),
      md5: v.optional(
        v.pipe(
          v.string(),
          v.description('MD5 sum pre-computed on client side.'),
          v.metadata({ examples: ['6c16e6e7d7587bd078e5117dda01d565'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('File name including the extension; can be omitted only for linked files.'),
          v.metadata({ examples: ['test.py'] }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('File size in bytes; can be omitted only for linked files.'),
          v.metadata({ examples: [70] }),
        ),
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountArticlesArticleIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/account/articles/{article_id}/files/{file_id}',
    tags: ['articles'],
    summary: 'Single File',
    description: 'View details of file for specified article',
    successDescription: 'OK. Article private file',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      file_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(PrivateFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountArticlesArticleIdFilesFileId = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      file_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountArticlesArticleIdFilesFileId = os
  .route({
    method: 'DELETE',
    path: '/account/articles/{article_id}/files/{file_id}',
    tags: ['articles'],
    summary: 'File Delete',
    description: 'Complete file upload',
    successStatus: 204,
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      file_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountArticlesArticleIdPrivateLinks = os
  .route({
    method: 'GET',
    path: '/account/articles/{article_id}/private_links',
    tags: ['articles'],
    summary: 'List private links',
    description: 'List private links',
    successDescription: 'OK. Article private links',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(PrivateLinkSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountArticlesArticleIdPrivateLinks = os
  .route({
    method: 'POST',
    path: '/account/articles/{article_id}/private_links',
    tags: ['articles'],
    summary: 'Create private link',
    description: 'Create new private link for this article',
    successStatus: 201,
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      expires_date: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Date when this private link should expire - optional. By default private links expire in 365 days.',
          ),
          v.metadata({ examples: ['2018-02-22 22:22:22'] }),
        ),
      ),
      read_only: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Optional, default true. Set to false to give private link users editing rights for this collection.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(PrivateLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountArticlesArticleIdPrivateLinksLinkId = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      link_id: v.string(),
      expires_date: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Date when this private link should expire - optional. By default private links expire in 365 days.',
          ),
          v.metadata({ examples: ['2018-02-22 22:22:22'] }),
        ),
      ),
      read_only: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Optional, default true. Set to false to give private link users editing rights for this collection.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountArticlesArticleIdPrivateLinksLinkId = os
  .route({
    method: 'DELETE',
    path: '/account/articles/{article_id}/private_links/{link_id}',
    tags: ['articles'],
    summary: 'Disable private link',
    description: 'Disable/delete private link for this article',
    successStatus: 204,
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      link_id: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountArticlesArticleIdPublish = os
  .route({
    method: 'POST',
    path: '/account/articles/{article_id}/publish',
    tags: ['articles'],
    summary: 'Private Article Publish',
    description:
      '- If the whole article is under embargo, it will not be published immediately, but when the embargo expires or is lifted.\n- When an article is published, a new public version will be generated. Any further updates to the article will affect the private article data. In order to make these changes publicly visible, an explicit publish operation is needed.',
    successStatus: 201,
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountArticlesArticleIdReserveDoi = os
  .route({
    method: 'POST',
    path: '/account/articles/{article_id}/reserve_doi',
    tags: ['articles'],
    summary: 'Private Article Reserve DOI',
    description: 'Reserve DOI for article',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ArticleDOISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountArticlesArticleIdReserveHandle = os
  .route({
    method: 'POST',
    path: '/account/articles/{article_id}/reserve_handle',
    tags: ['articles'],
    summary: 'Private Article Reserve Handle',
    description: 'Reserve Handle for article',
  })
  .input(
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ArticleHandleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountArticlesArticleIdResource = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      doi: v.optional(v.pipe(v.optional(v.string(), ''), v.description('DOI of resource item'))),
      id: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(255)), ''),
          v.description('ID of resource item'),
          v.metadata({ examples: ['aaaa23512'] }),
        ),
      ),
      link: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(255)), ''),
          v.description('Link of resource item'),
          v.metadata({ examples: ['https://docs.figshare.com'] }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(100)), ''),
          v.description('Status of resource item'),
          v.metadata({ examples: ['frozen'] }),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(1000)), ''),
          v.description('Title of resource item'),
          v.metadata({ examples: ['Test title'] }),
        ),
      ),
      version: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('Version of resource item'),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountArticlesArticleIdVersionsVersionId = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      version_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      authors: v.optional(
        v.pipe(
          v.optional(v.array(v.object({})), []),
          v.description(
            'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
          ),
          v.metadata({ examples: [[{ name: 'John Doe' }, { id: 1000008 }]] }),
        ),
      ),
      categories: v.optional(
        v.pipe(
          v.optional(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            [],
          ),
          v.description(
            'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
          ),
          v.metadata({ examples: [[1, 10, 11]] }),
        ),
      ),
      categories_by_source_id: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of category source ids to be associated with the article, supersedes the categories property',
          ),
          v.metadata({ examples: [['300204', '400207']] }),
        ),
      ),
      custom_fields: v.optional(
        v.pipe(
          v.object({}),
          v.description('List of key, values pairs to be associated with the article'),
          v.metadata({ examples: [{ defined_key: 'value for it' }] }),
        ),
      ),
      custom_fields_list: v.optional(
        v.pipe(
          v.array(CustomArticleFieldAddSchema),
          v.description('List of custom fields values, supersedes custom_fields parameter'),
        ),
      ),
      defined_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
          ),
          v.metadata({ examples: ['media'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(10000)), ''),
          v.description(
            'The article description. In a publisher case, usually this is the remote article description',
          ),
          v.metadata({ examples: ['Test description of article'] }),
        ),
      ),
      doi: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          ),
        ),
      ),
      funding: v.optional(
        v.pipe(v.optional(v.string(), ''), v.description('Grant number or funding authority')),
      ),
      funding_list: v.optional(
        v.pipe(v.array(FundingCreateSchema), v.description('Funding creation / update items')),
      ),
      group_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
          ),
        ),
      ),
      handle: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          ),
        ),
      ),
      is_metadata_record: v.optional(
        v.pipe(
          v.boolean(),
          v.description('True if article has no files'),
          v.metadata({ examples: [true] }),
        ),
      ),
      keywords: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('List of tags to be associated with the article. Tags can be used instead'),
          v.metadata({ examples: [['tag1', 'tag2']] }),
        ),
      ),
      license: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('License id for this article.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      metadata_reason: v.optional(
        v.pipe(
          v.string(),
          v.description('Article metadata reason'),
          v.metadata({ examples: ['hosted somewhere else'] }),
        ),
      ),
      references: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
          ),
          v.metadata({ examples: [['http://figshare.com', 'http://api.figshare.com']] }),
        ),
      ),
      resource_doi: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
          ),
        ),
      ),
      resource_title: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable to regular users. In a publisher case, this is the publisher article title.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of tags to be associated with the article. Keywords can be used instead',
          ),
          v.metadata({ examples: [['tag1', 'tag2']] }),
        ),
      ),
      timeline: v.optional(TimelineUpdateSchema),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
          v.description('Title of article'),
          v.metadata({ examples: ['Test article title'] }),
        ),
      ),
    }),
  )
  .output(LocationWarningsUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountArticlesArticleIdVersionsVersionIdUpdateThumb = os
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
    v.object({
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      version_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      file_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('File ID'),
          v.metadata({ examples: [123] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountAuthorsSearch = os
  .route({
    method: 'POST',
    path: '/account/authors/search',
    tags: ['authors'],
    summary: 'Search Authors',
    description: 'Search for authors',
    successDescription: 'OK. An array of authors',
  })
  .input(PrivateAuthorsSearchSchema)
  .output(v.array(AuthorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAuthorsAuthorId = os
  .route({
    method: 'GET',
    path: '/account/authors/{author_id}',
    tags: ['authors'],
    summary: 'Author details',
    description: 'View author details',
    successDescription: 'OK. Article representation',
  })
  .input(
    v.object({
      author_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(AuthorCompleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountCategories = os
  .route({
    method: 'GET',
    path: '/account/categories',
    tags: ['institutions'],
    summary: 'Private Account Categories',
    description: 'List institution categories (including parent Categories)',
    successDescription: 'OK. An array of categories',
  })
  .output(v.array(CategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountCollections = os
  .route({
    method: 'GET',
    path: '/account/collections',
    tags: ['collections'],
    summary: 'Private Collections List',
    description: 'List private collections',
    successDescription: 'OK. An array of collections',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
      order: v.optional(
        v.optional(
          v.picklist(['published_date', 'modified_date', 'views', 'shares', 'cites']),
          'published_date',
        ),
      ),
      order_direction: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
    }),
  )
  .output(v.array(CollectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountCollections = os
  .route({
    method: 'POST',
    path: '/account/collections',
    tags: ['collections'],
    summary: 'Create collection',
    description: 'Create a new Collection by sending collection information',
    successStatus: 201,
  })
  .input(CollectionCreateSchema)
  .output(LocationWarningsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountCollectionsSearch = os
  .route({
    method: 'POST',
    path: '/account/collections/search',
    tags: ['collections'],
    summary: 'Private Collections Search',
    description: 'Returns a list of private Collections',
    successDescription: 'OK. An array of collections',
  })
  .input(PrivateCollectionSearchSchema)
  .output(v.array(CollectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountCollectionsCollectionId = os
  .route({
    method: 'GET',
    path: '/account/collections/{collection_id}',
    tags: ['collections'],
    summary: 'Collection details',
    description: 'View a collection',
    successDescription: 'OK. Collection representation',
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(CollectionCompletePrivateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountCollectionsCollectionId = os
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
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      articles: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of articles to be associated with the collection'),
          v.metadata({ examples: [[2000001, 2000005]] }),
        ),
      ),
      authors: v.optional(
        v.pipe(
          v.optional(v.array(v.object({})), []),
          v.description(
            'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
          ),
          v.metadata({ examples: [[{ name: 'John Doe' }, { id: 20005 }]] }),
        ),
      ),
      categories: v.optional(
        v.pipe(
          v.optional(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            [],
          ),
          v.description(
            'List of category ids to be associated with the collection (e.g [1, 23, 33, 66])',
          ),
          v.metadata({ examples: [[1, 10, 11]] }),
        ),
      ),
      categories_by_source_id: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of category source ids to be associated with the article, supersedes the categories property',
          ),
          v.metadata({ examples: [['300204', '400207']] }),
        ),
      ),
      custom_fields: v.optional(
        v.pipe(
          v.object({}),
          v.description('List of key, values pairs to be associated with the collection'),
          v.metadata({ examples: [{ defined_key: 'value for it' }] }),
        ),
      ),
      custom_fields_list: v.optional(
        v.pipe(
          v.array(CustomArticleFieldAddSchema),
          v.description('List of custom fields values, supersedes custom_fields parameter'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(10000)), ''),
          v.description(
            'The collection description. In a publisher case, usually this is the remote collection description',
          ),
          v.metadata({ examples: ['Test description of collection'] }),
        ),
      ),
      doi: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          ),
        ),
      ),
      funding: v.optional(
        v.pipe(v.optional(v.string(), ''), v.description('Grant number or funding authority')),
      ),
      funding_list: v.optional(
        v.pipe(v.array(FundingCreateSchema), v.description('Funding creation / update items')),
      ),
      group_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
          ),
        ),
      ),
      handle: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          ),
        ),
      ),
      keywords: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of tags to be associated with the collection. Tags can be used instead',
          ),
          v.metadata({ examples: [['tag1', 'tag2']] }),
        ),
      ),
      references: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
          ),
          v.metadata({ examples: [['http://figshare.com', 'http://api.figshare.com']] }),
        ),
      ),
      resource_doi: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
          ),
        ),
      ),
      resource_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Not applicable to regular users. In a publisher case, this is the publisher article id',
          ),
        ),
      ),
      resource_link: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Not applicable to regular users. In a publisher case, this is the publisher article link',
          ),
        ),
      ),
      resource_title: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable to regular users. In a publisher case, this is the publisher article title.',
          ),
        ),
      ),
      resource_version: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Not applicable to regular users. In a publisher case, this is the publisher article version',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of tags to be associated with the collection. Keywords can be used instead',
          ),
          v.metadata({ examples: [['tag1', 'tag2']] }),
        ),
      ),
      timeline: v.optional(TimelineUpdateSchema),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
          v.description('Title of collection'),
          v.metadata({ examples: ['Test collection title'] }),
        ),
      ),
    }),
  )
  .output(LocationWarningsUpdateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountCollectionsCollectionId = os
  .route({
    method: 'DELETE',
    path: '/account/collections/{collection_id}',
    tags: ['collections'],
    summary: 'Delete collection',
    description: 'Delete n collection',
    successStatus: 204,
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountCollectionsCollectionIdArticles = os
  .route({
    method: 'GET',
    path: '/account/collections/{collection_id}/articles',
    tags: ['collections'],
    summary: 'List collection articles',
    description: 'List collection articles',
    successDescription: 'OK. Articles List',
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
    }),
  )
  .output(v.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountCollectionsCollectionIdArticles = os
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
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      articles: v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Id of article'),
          ),
        ),
        v.description('List of article ids'),
        v.metadata({ examples: [[2000003, 2000004]] }),
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountCollectionsCollectionIdArticles = os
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
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      articles: v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Id of article'),
          ),
        ),
        v.description('List of article ids'),
        v.metadata({ examples: [[2000003, 2000004]] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountCollectionsCollectionIdArticlesArticleId = os
  .route({
    method: 'DELETE',
    path: '/account/collections/{collection_id}/articles/{article_id}',
    tags: ['collections'],
    summary: 'Delete collection article',
    description: 'De-associate article from collection',
    successStatus: 204,
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountCollectionsCollectionIdAuthors = os
  .route({
    method: 'GET',
    path: '/account/collections/{collection_id}/authors',
    tags: ['collections'],
    summary: 'List collection authors',
    description: 'List collection authors',
    successDescription: 'OK. Embargo for article',
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(AuthorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountCollectionsCollectionIdAuthors = os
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
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      authors: v.pipe(
        v.array(v.object({})),
        v.description(
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        ),
        v.metadata({ examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]] }),
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountCollectionsCollectionIdAuthors = os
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
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      authors: v.pipe(
        v.array(v.object({})),
        v.description(
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        ),
        v.metadata({ examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountCollectionsCollectionIdAuthorsAuthorId = os
  .route({
    method: 'DELETE',
    path: '/account/collections/{collection_id}/authors/{author_id}',
    tags: ['collections'],
    summary: 'Delete collection author',
    description: 'Delete collection author',
    successStatus: 204,
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      author_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountCollectionsCollectionIdCategories = os
  .route({
    method: 'GET',
    path: '/account/collections/{collection_id}/categories',
    tags: ['collections'],
    summary: 'List collection categories',
    description: 'List collection categories',
    successDescription: 'OK. Categories list',
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(CategorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountCollectionsCollectionIdCategories = os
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
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      categories: v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Id of category'),
          ),
        ),
        v.description('List of category ids'),
        v.metadata({ examples: [[1, 10, 11]] }),
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountCollectionsCollectionIdCategories = os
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
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      categories: v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Id of category'),
          ),
        ),
        v.description('List of category ids'),
        v.metadata({ examples: [[1, 10, 11]] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountCollectionsCollectionIdCategoriesCategoryId = os
  .route({
    method: 'DELETE',
    path: '/account/collections/{collection_id}/categories/{category_id}',
    tags: ['collections'],
    summary: 'Delete collection category',
    description: 'De-associate category from collection',
    successStatus: 204,
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      category_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountCollectionsCollectionIdPrivateLinks = os
  .route({
    method: 'GET',
    path: '/account/collections/{collection_id}/private_links',
    tags: ['collections'],
    summary: 'List collection private links',
    description: 'List article private links',
    successDescription: 'OK. Collection private links',
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(PrivateLinkSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountCollectionsCollectionIdPrivateLinks = os
  .route({
    method: 'POST',
    path: '/account/collections/{collection_id}/private_links',
    tags: ['collections'],
    summary: 'Create collection private link',
    description: 'Create new private link',
    successStatus: 201,
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      expires_date: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Date when this private link should expire - optional. By default private links expire in 365 days.',
          ),
          v.metadata({ examples: ['2018-02-22 22:22:22'] }),
        ),
      ),
      read_only: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Optional, default true. Set to false to give private link users editing rights for this collection.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(PrivateLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountCollectionsCollectionIdPrivateLinksLinkId = os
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
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      link_id: v.string(),
      expires_date: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Date when this private link should expire - optional. By default private links expire in 365 days.',
          ),
          v.metadata({ examples: ['2018-02-22 22:22:22'] }),
        ),
      ),
      read_only: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Optional, default true. Set to false to give private link users editing rights for this collection.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountCollectionsCollectionIdPrivateLinksLinkId = os
  .route({
    method: 'DELETE',
    path: '/account/collections/{collection_id}/private_links/{link_id}',
    tags: ['collections'],
    summary: 'Disable private link',
    description: 'Disable/delete private link for this collection',
    successStatus: 204,
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      link_id: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountCollectionsCollectionIdPublish = os
  .route({
    method: 'POST',
    path: '/account/collections/{collection_id}/publish',
    tags: ['collections'],
    summary: 'Private Collection Publish',
    description:
      'When a collection is published, a new public version will be generated. Any further updates to the collection will affect the private collection data. In order to make these changes publicly visible, an explicit publish operation is needed.',
    successStatus: 201,
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountCollectionsCollectionIdReserveDoi = os
  .route({
    method: 'POST',
    path: '/account/collections/{collection_id}/reserve_doi',
    tags: ['collections'],
    summary: 'Private Collection Reserve DOI',
    description: 'Reserve DOI for collection',
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(CollectionDOISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountCollectionsCollectionIdReserveHandle = os
  .route({
    method: 'POST',
    path: '/account/collections/{collection_id}/reserve_handle',
    tags: ['collections'],
    summary: 'Private Collection Reserve Handle',
    description: 'Reserve Handle for collection',
  })
  .input(
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(CollectionHandleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountCollectionsCollectionIdResource = os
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
    v.object({
      collection_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      doi: v.optional(v.pipe(v.optional(v.string(), ''), v.description('DOI of resource item'))),
      id: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(255)), ''),
          v.description('ID of resource item'),
          v.metadata({ examples: ['aaaa23512'] }),
        ),
      ),
      link: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(255)), ''),
          v.description('Link of resource item'),
          v.metadata({ examples: ['https://docs.figshare.com'] }),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(100)), ''),
          v.description('Status of resource item'),
          v.metadata({ examples: ['frozen'] }),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(1000)), ''),
          v.description('Title of resource item'),
          v.metadata({ examples: ['Test title'] }),
        ),
      ),
      version: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('Version of resource item'),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountFundingSearch = os
  .route({
    method: 'POST',
    path: '/account/funding/search',
    tags: ['other'],
    summary: 'Search Funding',
    description: 'Search for fundings',
    successDescription: 'OK. An array of funding information',
  })
  .input(FundingSearchSchema)
  .output(v.array(FundingInformationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitution = os
  .route({
    method: 'GET',
    path: '/account/institution',
    tags: ['institutions'],
    summary: 'Private Account Institutions',
    description: 'Account institution details',
    successDescription: 'OK. An array of institutions',
  })
  .output(InstitutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitutionAccounts = os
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
      is_active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(1n),
        ),
      ),
      institution_user_id: v.optional(v.string()),
      email: v.optional(v.string()),
      id_lte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      id_gte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
    }),
  )
  .output(v.array(ShortAccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountInstitutionAccounts = os
  .route({
    method: 'POST',
    path: '/account/institution/accounts',
    tags: ['institutions'],
    summary: 'Create new Institution Account',
    description: 'Create a new Account by sending account information',
    successStatus: 201,
  })
  .input(AccountCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountInstitutionAccountsSearch = os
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
  .output(v.array(ShortAccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountInstitutionAccountsAccountId = os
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
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      group_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
        ),
      ),
      is_active: v.pipe(v.boolean(), v.description('Is account active')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitutionArticles = os
  .route({
    method: 'GET',
    path: '/account/institution/articles',
    tags: ['institutions'],
    summary: 'Private Institution Articles',
    description: 'Get Articles from own institution. User must be administrator of the institution',
    successDescription: 'OK. An array of articles belonging to the institution',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
      order: v.optional(
        v.optional(
          v.picklist(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites']),
          'published_date',
        ),
      ),
      order_direction: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      published_since: v.optional(v.string()),
      modified_since: v.optional(v.string()),
      status: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      resource_doi: v.optional(v.string()),
      item_type: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(v.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitutionCustomFields = os
  .route({
    method: 'GET',
    path: '/account/institution/custom_fields',
    tags: ['institutions'],
    summary: 'Private account institution group custom fields',
    description:
      'Returns the custom fields in the group the user belongs to, or the ones in the group specified, if the user has access.',
    successDescription: 'OK. An array of custom fields',
  })
  .input(
    v.object({
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(v.array(ShortCustomFieldSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountInstitutionCustomFieldsCustomFieldIdItemsUpload = os
  .route({
    method: 'POST',
    path: '/account/institution/custom_fields/{custom_field_id}/items/upload',
    tags: ['institutions'],
    summary: 'Custom fields values files upload',
    description:
      'Uploads a CSV containing values for a specific custom field of type <b>dropdown_large_list</b>. More details in the <a href="#custom_fields">Custom Fields section</a>',
  })
  .input(
    v.object({
      custom_field_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.pipe(v.object({}), v.metadata({ examples: [{ code: 200, message: 'OK' }] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitutionEmbargoOptions = os
  .route({
    method: 'GET',
    path: '/account/institution/embargo_options',
    tags: ['institutions'],
    summary: 'Private Account Institution embargo options',
    description: 'Account institution embargo options details',
    successDescription: 'OK. An array of embargo options',
  })
  .output(v.array(GroupEmbargoOptionsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitutionGroups = os
  .route({
    method: 'GET',
    path: '/account/institution/groups',
    tags: ['institutions'],
    summary: 'Private Account Institution Groups',
    description:
      'Returns the groups for which the account has administrative privileges (assigned and inherited).',
    successDescription: 'OK. An array of Groups',
  })
  .output(v.array(GroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitutionGroupsGroupIdEmbargoOptions = os
  .route({
    method: 'GET',
    path: '/account/institution/groups/{group_id}/embargo_options',
    tags: ['institutions'],
    summary: 'Private Account Institution Group Embargo Options',
    description: 'Account institution group embargo options details',
    successDescription: 'OK. An array of embargo options',
  })
  .input(
    v.object({
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(GroupEmbargoOptionsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitutionReviewCurationId = os
  .route({
    method: 'GET',
    path: '/account/institution/review/{curation_id}',
    tags: ['institutions'],
    summary: 'Institution Curation Review',
    description: 'Retrieve a certain curation review by its ID',
    successDescription: 'OK. A curation review.',
  })
  .input(
    v.object({
      curation_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(CurationDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitutionReviewCurationIdComments = os
  .route({
    method: 'GET',
    path: '/account/institution/review/{curation_id}/comments',
    tags: ['institutions'],
    summary: 'Institution Curation Review Comments',
    description: "Retrieve a certain curation review's comments.",
    successDescription: "OK. A curation review's comments.",
  })
  .input(
    v.object({
      curation_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
    }),
  )
  .output(CurationCommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountInstitutionReviewCurationIdComments = os
  .route({
    method: 'POST',
    path: '/account/institution/review/{curation_id}/comments',
    tags: ['institutions'],
    summary: 'POST Institution Curation Review Comment',
    description: 'Add a new comment to the review.',
    successDescription: 'OK.',
  })
  .input(
    v.object({
      curation_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      text: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description('The contents/value of the comment'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitutionReviews = os
  .route({
    method: 'GET',
    path: '/account/institution/reviews',
    tags: ['institutions'],
    summary: 'Institution Curation Reviews',
    description: 'Retrieve a list of curation reviews for this institution',
    successDescription: 'OK. A list of curation reviews.',
  })
  .input(
    v.object({
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      article_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      status: v.optional(v.picklist(['pending', 'approved', 'rejected', 'closed'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
    }),
  )
  .output(CurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitutionRoles = os
  .route({
    method: 'GET',
    path: '/account/institution/roles',
    tags: ['institutions'],
    summary: 'Private Account Institution Roles',
    description: 'Returns the roles available for groups and the institution group.',
    successDescription: 'OK. An array of Roles',
  })
  .output(v.array(RoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitutionRolesAccountId = os
  .route({
    method: 'GET',
    path: '/account/institution/roles/{account_id}',
    tags: ['institutions'],
    summary: 'List Institution Account Group Roles',
    description: 'List Institution Account Group Roles',
    successDescription: 'OK. Account Group Roles',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(AccountGroupRolesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountInstitutionRolesAccountId = os
  .route({
    method: 'POST',
    path: '/account/institution/roles/{account_id}',
    tags: ['institutions'],
    summary: 'Add Institution Account Group Roles',
    description: 'Add Institution Account Group Roles',
    successStatus: 201,
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountInstitutionRolesAccountIdGroupIdRoleId = os
  .route({
    method: 'DELETE',
    path: '/account/institution/roles/{account_id}/{group_id}/{role_id}',
    tags: ['institutions'],
    summary: 'Delete Institution Account Group Role',
    description: 'Delete Institution Account Group Role',
    successStatus: 204,
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      role_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountInstitutionUsersAccountId = os
  .route({
    method: 'GET',
    path: '/account/institution/users/{account_id}',
    tags: ['institutions'],
    summary: 'Private Account Institution User',
    description: 'Retrieve institution user information using the account_id',
    successDescription: 'OK. User representation',
  })
  .input(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountLicenses = os
  .route({
    method: 'GET',
    path: '/account/licenses',
    tags: ['other'],
    summary: 'Private Account Licenses',
    description:
      "This is a private endpoint that requires OAuth. It will return a list with figshare public licenses AND licenses defined for account's institution.",
    successDescription: 'OK. An array of personal licenses',
  })
  .output(v.array(LicenseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProjects = os
  .route({
    method: 'GET',
    path: '/account/projects',
    tags: ['projects'],
    summary: 'Private Projects',
    description: 'List private projects',
    successDescription: 'OK. An array of projects',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
      order: v.optional(
        v.optional(v.picklist(['published_date', 'modified_date', 'views']), 'published_date'),
      ),
      order_direction: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      storage: v.optional(v.picklist(['group', 'individual'])),
      roles: v.optional(v.string()),
    }),
  )
  .output(v.array(ProjectPrivateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountProjects = os
  .route({
    method: 'POST',
    path: '/account/projects',
    tags: ['projects'],
    summary: 'Create project',
    description: 'Create a new project',
    successStatus: 201,
  })
  .input(ProjectCreateSchema)
  .output(CreateProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountProjectsSearch = os
  .route({
    method: 'POST',
    path: '/account/projects/search',
    tags: ['projects'],
    summary: 'Private Projects search',
    description: 'Search inside the private projects',
    successDescription: 'OK. An array of projects',
  })
  .input(ProjectsSearchSchema)
  .output(v.array(ProjectPrivateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProjectsProjectId = os
  .route({
    method: 'GET',
    path: '/account/projects/{project_id}',
    tags: ['projects'],
    summary: 'View project details',
    description: 'View a private project',
    successDescription: 'OK. Project representation',
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ProjectCompletePrivateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountProjectsProjectId = os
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
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      custom_fields: v.optional(
        v.pipe(
          v.object({}),
          v.description('List of key, values pairs to be associated with the project'),
          v.metadata({ examples: [{ defined_key: 'value for it' }] }),
        ),
      ),
      custom_fields_list: v.optional(
        v.pipe(
          v.array(CustomArticleFieldAddSchema),
          v.description('List of custom fields values, supersedes custom_fields parameter'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(10000)),
          v.description('Project description'),
          v.metadata({ examples: ['project description'] }),
        ),
      ),
      funding: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
          ),
          v.metadata({ examples: [''] }),
        ),
      ),
      funding_list: v.optional(
        v.pipe(v.array(FundingCreateSchema), v.description('Funding creation / update items')),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
          v.description('The title for this project - mandatory. 3 - 1000 characters.'),
          v.metadata({ examples: ['project title'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountProjectsProjectId = os
  .route({
    method: 'DELETE',
    path: '/account/projects/{project_id}',
    tags: ['projects'],
    summary: 'Delete project',
    description:
      'A project can be deleted only if: - it is not public - it does not have public articles.\n\nWhen an individual project is deleted, all the articles are moved to my data of each owner.\n\nWhen a group project is deleted, all the articles and files are deleted as well. Only project owner, group admin and above can delete a project.\n',
    successStatus: 204,
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProjectsProjectIdArticles = os
  .route({
    method: 'GET',
    path: '/account/projects/{project_id}/articles',
    tags: ['projects'],
    summary: 'List project articles',
    description: 'List project articles',
    successDescription: 'OK. List of articles',
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
    }),
  )
  .output(v.array(ArticleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountProjectsProjectIdArticles = os
  .route({
    method: 'POST',
    path: '/account/projects/{project_id}/articles',
    tags: ['projects'],
    summary: 'Create project article',
    description: 'Create a new Article and associate it with this project',
    successStatus: 201,
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
      authors: v.optional(
        v.pipe(
          v.optional(v.array(v.object({})), []),
          v.description(
            'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
          ),
          v.metadata({ examples: [[{ name: 'John Doe' }, { id: 1000008 }]] }),
        ),
      ),
      categories: v.optional(
        v.pipe(
          v.optional(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            [],
          ),
          v.description(
            'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
          ),
          v.metadata({ examples: [[1, 10, 11]] }),
        ),
      ),
      categories_by_source_id: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of category source ids to be associated with the article, supersedes the categories property',
          ),
          v.metadata({ examples: [['300204', '400207']] }),
        ),
      ),
      custom_fields: v.optional(
        v.pipe(
          v.object({}),
          v.description('List of key, values pairs to be associated with the article'),
          v.metadata({ examples: [{ defined_key: 'value for it' }] }),
        ),
      ),
      custom_fields_list: v.optional(
        v.pipe(
          v.array(CustomArticleFieldAddSchema),
          v.description('List of custom fields values, supersedes custom_fields parameter'),
        ),
      ),
      defined_type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
          ),
          v.metadata({ examples: ['media'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(10000)), ''),
          v.description(
            'The article description. In a publisher case, usually this is the remote article description',
          ),
          v.metadata({ examples: ['Test description of article'] }),
        ),
      ),
      doi: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          ),
        ),
      ),
      funding: v.optional(
        v.pipe(v.optional(v.string(), ''), v.description('Grant number or funding authority')),
      ),
      funding_list: v.optional(
        v.pipe(v.array(FundingCreateSchema), v.description('Funding creation / update items')),
      ),
      handle: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          ),
        ),
      ),
      keywords: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('List of tags to be associated with the article. Tags can be used instead'),
          v.metadata({ examples: [['tag1', 'tag2']] }),
        ),
      ),
      license: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('License id for this article.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      references: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
          ),
          v.metadata({ examples: [['http://figshare.com', 'http://api.figshare.com']] }),
        ),
      ),
      resource_doi: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
          ),
        ),
      ),
      resource_title: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Not applicable to regular users. In a publisher case, this is the publisher article title.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'List of tags to be associated with the article. Keywords can be used instead',
          ),
          v.metadata({ examples: [['tag1', 'tag2']] }),
        ),
      ),
      timeline: v.optional(TimelineUpdateSchema),
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(1000)),
        v.description('Title of article'),
        v.metadata({ examples: ['Test article title'] }),
      ),
    }),
  )
  .output(LocationWarningsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProjectsProjectIdArticlesArticleId = os
  .route({
    method: 'GET',
    path: '/account/projects/{project_id}/articles/{article_id}',
    tags: ['projects'],
    summary: 'Project article details',
    description: 'Project article details',
    successDescription: 'OK. Article representation',
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ProjectArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountProjectsProjectIdArticlesArticleId = os
  .route({
    method: 'DELETE',
    path: '/account/projects/{project_id}/articles/{article_id}',
    tags: ['projects'],
    summary: 'Delete project article',
    description: 'Delete project article',
    successStatus: 204,
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProjectsProjectIdArticlesArticleIdFiles = os
  .route({
    method: 'GET',
    path: '/account/projects/{project_id}/articles/{article_id}/files',
    tags: ['projects'],
    summary: 'Project article list files',
    description: 'List article files',
    successDescription: 'OK. List of files',
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(PrivateFileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProjectsProjectIdArticlesArticleIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/account/projects/{project_id}/articles/{article_id}/files/{file_id}',
    tags: ['projects'],
    summary: 'Project article file details',
    description: 'Project article file details',
    successDescription: 'OK. File representation',
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      article_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      file_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(PrivateFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProjectsProjectIdCollaborators = os
  .route({
    method: 'GET',
    path: '/account/projects/{project_id}/collaborators',
    tags: ['projects'],
    summary: 'List project collaborators',
    description: 'List Project collaborators and invited users',
    successDescription: 'OK. List of Collaborators',
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(v.array(ProjectCollaboratorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountProjectsProjectIdCollaborators = os
  .route({
    method: 'POST',
    path: '/account/projects/{project_id}/collaborators',
    tags: ['projects'],
    summary: 'Invite project collaborators',
    description: 'Invite users to collaborate on project or view the project',
    successStatus: 201,
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      comment: v.optional(
        v.pipe(
          v.string(),
          v.description('Text sent when inviting the user to the project'),
          v.metadata({ examples: ['hey'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('Collaborator email'),
          v.metadata({ examples: ['user@domain.com'] }),
        ),
      ),
      role_name: v.pipe(
        v.picklist(['viewer', 'collaborator']),
        v.description('Role of the the collaborator inside the project'),
        v.metadata({ examples: ['viewer'] }),
      ),
      user_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('User id of the collaborator'),
          v.metadata({ examples: [100008] }),
        ),
      ),
    }),
  )
  .output(ResponseMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountProjectsProjectIdCollaboratorsUserId = os
  .route({
    method: 'DELETE',
    path: '/account/projects/{project_id}/collaborators/{user_id}',
    tags: ['projects'],
    summary: 'Remove project collaborator',
    description: 'Remove project collaborator',
    successStatus: 204,
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountProjectsProjectIdLeave = os
  .route({
    method: 'POST',
    path: '/account/projects/{project_id}/leave',
    tags: ['projects'],
    summary: 'Private Project Leave',
    description: "Please note: project's owner cannot leave the project.",
    successStatus: 204,
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProjectsProjectIdNotes = os
  .route({
    method: 'GET',
    path: '/account/projects/{project_id}/notes',
    tags: ['projects'],
    summary: 'List project notes',
    description: 'List project notes',
    successDescription: 'OK. List of project notes',
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(5000n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '10',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(1000n),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(5000n),
        ),
      ),
    }),
  )
  .output(v.array(ProjectNoteSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountProjectsProjectIdNotes = os
  .route({
    method: 'POST',
    path: '/account/projects/{project_id}/notes',
    tags: ['projects'],
    summary: 'Create project note',
    description: 'Create a new project note',
    successStatus: 201,
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      text: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3)),
        v.description('Text of the note'),
        v.metadata({ examples: ['note to remember'] }),
      ),
    }),
  )
  .output(LocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountProjectsProjectIdNotesNoteId = os
  .route({
    method: 'GET',
    path: '/account/projects/{project_id}/notes/{note_id}',
    tags: ['projects'],
    summary: 'Project note details',
    successDescription: 'OK. Note representation',
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      note_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ProjectNotePrivateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountProjectsProjectIdNotesNoteId = os
  .route({
    method: 'PUT',
    path: '/account/projects/{project_id}/notes/{note_id}',
    tags: ['projects'],
    summary: 'Update project note',
    successStatus: 205,
    successDescription: 'Reset Content',
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      note_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      text: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3)),
        v.description('Text of the note'),
        v.metadata({ examples: ['note to remember'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountProjectsProjectIdNotesNoteId = os
  .route({
    method: 'DELETE',
    path: '/account/projects/{project_id}/notes/{note_id}',
    tags: ['projects'],
    summary: 'Delete project note',
    successStatus: 204,
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      note_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountProjectsProjectIdPublish = os
  .route({
    method: 'POST',
    path: '/account/projects/{project_id}/publish',
    tags: ['projects'],
    summary: 'Private Project Publish',
    description: 'Publish a project. Possible after all items inside it are public',
  })
  .input(
    v.object({
      project_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    }),
  )
  .output(ResponseMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
