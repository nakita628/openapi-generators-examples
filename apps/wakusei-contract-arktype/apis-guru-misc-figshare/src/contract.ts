import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .output(type(ArticleSchema).array()),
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
    .output(type(AccountReportSchema).array()),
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
    .output(type(ArticleWithProjectSchema).array()),
  getAccountArticlesArticleId: oc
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
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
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
    ),
  getAccountArticlesArticleIdAuthors: oc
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
    .output(type(AuthorSchema).array()),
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
    .output(type(CategorySchema).array()),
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
    ),
  getAccountArticlesArticleIdEmbargo: oc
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
    ),
  getAccountArticlesArticleIdFiles: oc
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
    .output(type(PrivateFileSchema).array()),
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
    .output(type(PrivateLinkSchema).array()),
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
    .output(LocationSchema),
  postAccountArticlesArticleIdReserveDoi: oc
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
    .output(ArticleDOISchema),
  postAccountArticlesArticleIdReserveHandle: oc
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
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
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
    .output(type(AuthorSchema).array()),
  getAccountAuthorsAuthorId: oc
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
    .output(type(CategorySchema).array()),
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
    .output(type(CollectionSchema).array()),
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
    .output(type(CollectionSchema).array()),
  getAccountCollectionsCollectionId: oc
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
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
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
    ),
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
    .output(type(ArticleSchema).array()),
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
    .output(type(AuthorSchema).array()),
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
    .output(type(CategorySchema).array()),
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
    .output(type(PrivateLinkSchema).array()),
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
    .output(LocationSchema),
  postAccountCollectionsCollectionIdReserveDoi: oc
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
    .output(CollectionDOISchema),
  postAccountCollectionsCollectionIdReserveHandle: oc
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
    .output(type(FundingInformationSchema).array()),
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
    .output(type(ShortAccountSchema).array()),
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
    .output(type(ShortAccountSchema).array()),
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
    .output(type(ArticleSchema).array()),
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
    .output(type(ShortCustomFieldSchema).array()),
  postAccountInstitutionCustomFieldsCustomFieldIdItemsUpload: oc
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
    .output(type({})),
  getAccountInstitutionEmbargoOptions: oc
    .route({
      method: 'GET',
      path: '/account/institution/embargo_options',
      tags: ['institutions'],
      summary: 'Private Account Institution embargo options',
      description: 'Account institution embargo options details',
      successDescription: 'OK. An array of embargo options',
    })
    .output(type(GroupEmbargoOptionsSchema).array()),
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
    .output(type(GroupSchema).array()),
  getAccountInstitutionGroupsGroupIdEmbargoOptions: oc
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
    .output(type(GroupEmbargoOptionsSchema).array()),
  getAccountInstitutionReviewCurationId: oc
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
    .output(type(RoleSchema).array()),
  getAccountInstitutionRolesAccountId: oc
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
    ),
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
    .output(type(LicenseSchema).array()),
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
    .output(type(ProjectPrivateSchema).array()),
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
    .output(type(ProjectPrivateSchema).array()),
  getAccountProjectsProjectId: oc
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
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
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
    ),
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
    .output(type(ArticleSchema).array()),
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
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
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
    .output(type(PrivateFileSchema).array()),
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
    .output(type(ProjectCollaboratorSchema).array()),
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
    ),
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
    .output(type(ProjectNoteSchema).array()),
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
    ),
  postAccountProjectsProjectIdPublish: oc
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
        'institution?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'published_since?': type('string'),
        'modified_since?': type('string'),
        'group?': type('string')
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
        'doi?': type('string'),
        'handle?': type('string'),
      }),
    )
    .output(type(ArticleSchema).array()),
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
    .output(type(ArticleWithProjectSchema).array()),
  getArticlesArticleId: oc
    .route({
      method: 'GET',
      path: '/articles/{article_id}',
      tags: ['articles'],
      summary: 'View article details',
      description: 'View an article',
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
    .output(type(PublicFileSchema).array()),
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
    .output(type(ArticleVersionsSchema).array()),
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
      type({
        article_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        v_number: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
      type({
        article_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        v_number: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
      type({
        article_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        v_number: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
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
    .output(type(CategorySchema).array()),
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
        'institution?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'published_since?': type('string'),
        'modified_since?': type('string'),
        'group?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'resource_doi?': type('string'),
        'doi?': type('string'),
        'handle?': type('string'),
      }),
    )
    .output(type(CollectionSchema).array()),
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
    .output(type(CollectionSchema).array()),
  getCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}',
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
    .output(type(ArticleSchema).array()),
  getCollectionsCollectionIdVersions: oc
    .route({
      method: 'GET',
      path: '/collections/{collection_id}/versions',
      tags: ['collections'],
      summary: 'Collection Versions list',
      description: 'Returns a list of public collection Versions',
      successDescription: 'OK. An array of versions',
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
    .output(type(CollectionVersionsSchema).array()),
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
      type({
        collection_id: type('string')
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
    .input(
      type({
        file_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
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
      type({
        institution_string_id: type('string'),
        resource_id: type('string'),
        filename: type('string'),
      }),
    )
    .output(type(ArticleSchema).array()),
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
      type({
        'group_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type(ItemTypeSchema).array()),
  getLicenses: oc
    .route({
      method: 'GET',
      path: '/licenses',
      tags: ['other'],
      summary: 'Public Licenses',
      description: 'Returns a list of public licenses',
      successDescription: 'OK. An array of licenses',
    })
    .output(type(LicenseSchema).array()),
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
        'institution?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'published_since?': type('string'),
        'group?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(ProjectSchema).array()),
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
    .output(type(ProjectSchema).array()),
  getProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}',
      tags: ['projects'],
      summary: 'Public Project',
      description: 'View a project',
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
    .output(type(ArticleSchema).array()),
}
