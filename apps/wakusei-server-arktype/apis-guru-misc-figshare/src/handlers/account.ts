import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    }),
  )
  .output(type(ArticleSchema).array())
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
    type({
      'group_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type(AccountReportSchema).array())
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
  .output(type(ArticleWithProjectSchema).array())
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'authors?': type(type({}))
        .array()
        .describe(
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        ),
      'categories?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('List of category ids to be associated with the article(e.g [1, 23, 33, 66])'),
      'categories_by_source_id?': type('string[]').describe(
        'List of category source ids to be associated with the article, supersedes the categories property',
      ),
      'custom_fields?': type({}).describe(
        'List of key, values pairs to be associated with the article',
      ),
      'custom_fields_list?': type(CustomArticleFieldAddSchema)
        .array()
        .describe('List of custom fields values, supersedes custom_fields parameter'),
      'defined_type?': type('string').describe(
        '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'The article description. In a publisher case, usually this is the remote article description',
        ),
      'doi?': type('string').describe(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
      'funding?': type('string').describe('Grant number or funding authority'),
      'funding_list?': type(FundingCreateSchema)
        .array()
        .describe('Funding creation / update items'),
      'group_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
        ),
      'handle?': type('string').describe(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
      'is_metadata_record?': type('boolean').describe('True if article has no files'),
      'keywords?': type('string[]').describe(
        'List of tags to be associated with the article. Tags can be used instead',
      ),
      'license?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('License id for this article.'),
      'metadata_reason?': type('string').describe('Article metadata reason'),
      'references?': type('string[]').describe(
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      ),
      'resource_doi?': type('string').describe(
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      ),
      'resource_title?': type('string').describe(
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      ),
      'tags?': type('string[]').describe(
        'List of tags to be associated with the article. Keywords can be used instead',
      ),
      'timeline?': TimelineUpdateSchema,
      'title?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Title of article'),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(AuthorSchema).array())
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      authors: type(type({}))
        .array()
        .describe(
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      authors: type(type({}))
        .array()
        .describe(
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      author_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(CategorySchema).array())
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      categories: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of category'),
      )
        .array()
        .describe('List of category ids'),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      categories: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of category'),
      )
        .array()
        .describe('List of category ids'),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      category_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      reason: type('string').describe('Reason for confidentiality'),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      embargo_date: type('string').describe(
        "Date when the embargo expires and the article gets published, '0' value will set up permanent embargo",
      ),
      'embargo_options?': type(type({}))
        .array()
        .describe(
          "List of embargo permissions to be associated with the article. The list must contain `id` and can also contain `group_ids`(a field that only applies to 'logged_in' permissions). The new list replaces old options in the database, and an empty list removes all permissions for this article. Administration permission has to be set up alone but logged in and IP range permissions can be set up together.",
        ),
      'embargo_reason?': type('string').describe('Reason for setting embargo'),
      'embargo_title?': type('string').describe('Title for embargo'),
      embargo_type: type("'article' | 'file'").describe(
        'Embargo can be enabled at the article or the file level. Possible values: article, file',
      ),
      is_embargoed: type('boolean').describe('Embargo status'),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(PrivateFileSchema).array())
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'link?': type('string').describe(
        'Url for an existing file that will not be uploaded to Figshare',
      ),
      'md5?': type('string').describe('MD5 sum pre-computed on client side.'),
      'name?': type('string').describe(
        'File name including the extension; can be omitted only for linked files.',
      ),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File size in bytes; can be omitted only for linked files.'),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(PrivateLinkSchema).array())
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'expires_date?': type('string').describe(
        'Date when this private link should expire - optional. By default private links expire in 365 days.',
      ),
      'read_only?': type('boolean').describe(
        'Optional, default true. Set to false to give private link users editing rights for this collection.',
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      link_id: type('string'),
      'expires_date?': type('string').describe(
        'Date when this private link should expire - optional. By default private links expire in 365 days.',
      ),
      'read_only?': type('boolean').describe(
        'Optional, default true. Set to false to give private link users editing rights for this collection.',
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      link_id: type('string'),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'doi?': type('string').describe('DOI of resource item'),
      'id?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('ID of resource item'),
      'link?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Link of resource item'),
      'status?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Status of resource item'),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Title of resource item'),
      'version?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Version of resource item'),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      version_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'authors?': type(type({}))
        .array()
        .describe(
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        ),
      'categories?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('List of category ids to be associated with the article(e.g [1, 23, 33, 66])'),
      'categories_by_source_id?': type('string[]').describe(
        'List of category source ids to be associated with the article, supersedes the categories property',
      ),
      'custom_fields?': type({}).describe(
        'List of key, values pairs to be associated with the article',
      ),
      'custom_fields_list?': type(CustomArticleFieldAddSchema)
        .array()
        .describe('List of custom fields values, supersedes custom_fields parameter'),
      'defined_type?': type('string').describe(
        '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'The article description. In a publisher case, usually this is the remote article description',
        ),
      'doi?': type('string').describe(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
      'funding?': type('string').describe('Grant number or funding authority'),
      'funding_list?': type(FundingCreateSchema)
        .array()
        .describe('Funding creation / update items'),
      'group_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
        ),
      'handle?': type('string').describe(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
      'is_metadata_record?': type('boolean').describe('True if article has no files'),
      'keywords?': type('string[]').describe(
        'List of tags to be associated with the article. Tags can be used instead',
      ),
      'license?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('License id for this article.'),
      'metadata_reason?': type('string').describe('Article metadata reason'),
      'references?': type('string[]').describe(
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      ),
      'resource_doi?': type('string').describe(
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      ),
      'resource_title?': type('string').describe(
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      ),
      'tags?': type('string[]').describe(
        'List of tags to be associated with the article. Keywords can be used instead',
      ),
      'timeline?': TimelineUpdateSchema,
      'title?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Title of article'),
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
    type({
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      version_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'file_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('File ID'),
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
  .output(type(AuthorSchema).array())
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
    type({
      author_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
  .output(type(CategorySchema).array())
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'order?': type("'published_date' | 'modified_date' | 'views' | 'shares' | 'cites'"),
      'order_direction?': type("'asc' | 'desc'"),
    }),
  )
  .output(type(CollectionSchema).array())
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
  .output(type(CollectionSchema).array())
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'articles?': type('number.integer[]').describe(
        'List of articles to be associated with the collection',
      ),
      'authors?': type(type({}))
        .array()
        .describe(
          'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        ),
      'categories?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe(
          'List of category ids to be associated with the collection (e.g [1, 23, 33, 66])',
        ),
      'categories_by_source_id?': type('string[]').describe(
        'List of category source ids to be associated with the article, supersedes the categories property',
      ),
      'custom_fields?': type({}).describe(
        'List of key, values pairs to be associated with the collection',
      ),
      'custom_fields_list?': type(CustomArticleFieldAddSchema)
        .array()
        .describe('List of custom fields values, supersedes custom_fields parameter'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'The collection description. In a publisher case, usually this is the remote collection description',
        ),
      'doi?': type('string').describe(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
      'funding?': type('string').describe('Grant number or funding authority'),
      'funding_list?': type(FundingCreateSchema)
        .array()
        .describe('Funding creation / update items'),
      'group_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
        ),
      'handle?': type('string').describe(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
      'keywords?': type('string[]').describe(
        'List of tags to be associated with the collection. Tags can be used instead',
      ),
      'references?': type('string[]').describe(
        'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
      ),
      'resource_doi?': type('string').describe(
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      ),
      'resource_id?': type('string').describe(
        'Not applicable to regular users. In a publisher case, this is the publisher article id',
      ),
      'resource_link?': type('string').describe(
        'Not applicable to regular users. In a publisher case, this is the publisher article link',
      ),
      'resource_title?': type('string').describe(
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      ),
      'resource_version?': type('number.integer').describe(
        'Not applicable to regular users. In a publisher case, this is the publisher article version',
      ),
      'tags?': type('string[]').describe(
        'List of tags to be associated with the collection. Keywords can be used instead',
      ),
      'timeline?': TimelineUpdateSchema,
      'title?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Title of collection'),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    }),
  )
  .output(type(ArticleSchema).array())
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      articles: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of article'),
      )
        .array()
        .describe('List of article ids'),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      articles: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of article'),
      )
        .array()
        .describe('List of article ids'),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(AuthorSchema).array())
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      authors: type(type({}))
        .array()
        .describe(
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      authors: type(type({}))
        .array()
        .describe(
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      author_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(CategorySchema).array())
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      categories: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of category'),
      )
        .array()
        .describe('List of category ids'),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      categories: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of category'),
      )
        .array()
        .describe('List of category ids'),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      category_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(PrivateLinkSchema).array())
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'expires_date?': type('string').describe(
        'Date when this private link should expire - optional. By default private links expire in 365 days.',
      ),
      'read_only?': type('boolean').describe(
        'Optional, default true. Set to false to give private link users editing rights for this collection.',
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      link_id: type('string'),
      'expires_date?': type('string').describe(
        'Date when this private link should expire - optional. By default private links expire in 365 days.',
      ),
      'read_only?': type('boolean').describe(
        'Optional, default true. Set to false to give private link users editing rights for this collection.',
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      link_id: type('string'),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      collection_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'doi?': type('string').describe('DOI of resource item'),
      'id?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('ID of resource item'),
      'link?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Link of resource item'),
      'status?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Status of resource item'),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Title of resource item'),
      'version?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Version of resource item'),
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
  .output(type(FundingInformationSchema).array())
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'is_active?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 1n || ctx.mustBe('at most 1')),
      'institution_user_id?': type('string'),
      'email?': type('string'),
      'id_lte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'id_gte?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    }),
  )
  .output(type(ShortAccountSchema).array())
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
  .output(type(ShortAccountSchema).array())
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
    type({
      account_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      group_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
        ),
      is_active: type('boolean').describe('Is account active'),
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'order?': type(
        "'published_date' | 'modified_date' | 'views' | 'shares' | 'downloads' | 'cites'",
      ),
      'order_direction?': type("'asc' | 'desc'"),
      'published_since?': type('string'),
      'modified_since?': type('string'),
      'status?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'resource_doi?': type('string'),
      'item_type?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type(ArticleSchema).array())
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
    type({
      'group_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type(ShortCustomFieldSchema).array())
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
    type({
      custom_field_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type({}))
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
  .output(type(GroupEmbargoOptionsSchema).array())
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
  .output(type(GroupSchema).array())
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
    type({
      group_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(GroupEmbargoOptionsSchema).array())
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
    type({
      curation_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      curation_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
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
    type({
      curation_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      text: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('The contents/value of the comment'),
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
    type({
      'group_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'article_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'status?': type("'pending' | 'approved' | 'rejected' | 'closed'"),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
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
  .output(type(RoleSchema).array())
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
    type({
      account_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      account_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      account_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      group_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      role_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      account_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
  .output(type(LicenseSchema).array())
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'order?': type("'published_date' | 'modified_date' | 'views'"),
      'order_direction?': type("'asc' | 'desc'"),
      'storage?': type("'group' | 'individual'"),
      'roles?': type('string'),
    }),
  )
  .output(type(ProjectPrivateSchema).array())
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
  .output(type(ProjectPrivateSchema).array())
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'custom_fields?': type({}).describe(
        'List of key, values pairs to be associated with the project',
      ),
      'custom_fields_list?': type(CustomArticleFieldAddSchema)
        .array()
        .describe('List of custom fields values, supersedes custom_fields parameter'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('Project description'),
      'funding?': type('string').describe(
        'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
      ),
      'funding_list?': type(FundingCreateSchema)
        .array()
        .describe('Funding creation / update items'),
      'title?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The title for this project - mandatory. 3 - 1000 characters.'),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    }),
  )
  .output(type(ArticleSchema).array())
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'authors?': type(type({}))
        .array()
        .describe(
          'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
        ),
      'categories?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .array()
        .describe('List of category ids to be associated with the article(e.g [1, 23, 33, 66])'),
      'categories_by_source_id?': type('string[]').describe(
        'List of category source ids to be associated with the article, supersedes the categories property',
      ),
      'custom_fields?': type({}).describe(
        'List of key, values pairs to be associated with the article',
      ),
      'custom_fields_list?': type(CustomArticleFieldAddSchema)
        .array()
        .describe('List of custom fields values, supersedes custom_fields parameter'),
      'defined_type?': type('string').describe(
        '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'The article description. In a publisher case, usually this is the remote article description',
        ),
      'doi?': type('string').describe(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
      'funding?': type('string').describe('Grant number or funding authority'),
      'funding_list?': type(FundingCreateSchema)
        .array()
        .describe('Funding creation / update items'),
      'handle?': type('string').describe(
        'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
      ),
      'keywords?': type('string[]').describe(
        'List of tags to be associated with the article. Tags can be used instead',
      ),
      'license?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('License id for this article.'),
      'references?': type('string[]').describe(
        'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
      ),
      'resource_doi?': type('string').describe(
        'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
      ),
      'resource_title?': type('string').describe(
        'Not applicable to regular users. In a publisher case, this is the publisher article title.',
      ),
      'tags?': type('string[]').describe(
        'List of tags to be associated with the article. Keywords can be used instead',
      ),
      'timeline?': TimelineUpdateSchema,
      title: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('Title of article'),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(PrivateFileSchema).array())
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      article_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      file_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(type(ProjectCollaboratorSchema).array())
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'comment?': type('string').describe('Text sent when inviting the user to the project'),
      'email?': type('string').describe('Collaborator email'),
      role_name: type("'viewer' | 'collaborator'").describe(
        'Role of the the collaborator inside the project',
      ),
      'user_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('User id of the collaborator'),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      user_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 5000n || ctx.mustBe('at most 5000')),
    }),
  )
  .output(type(ProjectNoteSchema).array())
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      text: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .describe('Text of the note'),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      note_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      note_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      text: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .describe('Text of the note'),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      note_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    type({
      project_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(ResponseMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
